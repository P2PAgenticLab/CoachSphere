from datetime import datetime, timedelta, timezone

from sqlalchemy import select

from app import db
from app.assessments import get_assessment
from app.db import dispose_db, init_db
from app.models import AssessmentAttempt
from tests.conftest import signup

BSA = "pega-bsa-assessment"


def _headers(account: dict) -> dict:
    return {"Authorization": f"Bearer {account['token']}"}


async def _make_admin(client, email: str, name: str) -> dict:
    """Sign up with an address on the test ADMIN_EMAILS list.

    Signup itself grants admin to listed addresses, the same pattern every
    other test file uses. Promoting through the global sessionmaker instead
    breaks on Postgres: the engine's asyncpg connections stay bound to the
    event loop that created them, and each test module runs on a new loop.
    """
    return await signup(client, email, name=name)


def _perfect_answers(assessment_id: str) -> dict:
    assessment = get_assessment(assessment_id)
    assert assessment is not None
    answers = {}
    for question in assessment["questions"]:
        if question["type"] == "multiple_choice":
            answers[question["id"]] = question["correctChoiceId"]
        else:
            answers[question["id"]] = " ".join(question["keywords"])
    return answers


async def _start(client, account: dict, assessment_id: str = BSA) -> dict:
    response = await client.post(f"/v1/assessments/{assessment_id}/start", headers=_headers(account))
    assert response.status_code == 200, response.text
    return response.json()


async def test_list_hides_the_answer_keys(client):
    learner = await signup(client, "assess-list@p2psofttek.com")
    response = await client.get("/v1/assessments", headers=_headers(learner))
    assert response.status_code == 200
    body = response.json()
    assert "correctChoiceId" not in str(body)
    assert "keywords" not in str(body)
    roles = {item["role"] for item in body["assessments"]}
    assert roles == {"pega-bsa", "pega-csa", "python-backend", "behavioral"}
    bsa = next(item for item in body["assessments"] if item["id"] == BSA)
    assert bsa["timeLimitMinutes"] == 45
    assert bsa["passPercent"] == 70
    assert bsa["questionCount"] == 10
    assert bsa["latestAttempt"] is None

    anonymous = await client.get("/v1/assessments")
    assert anonymous.status_code == 401


async def test_start_stamps_a_deadline_and_hides_keys(client):
    learner = await signup(client, "assess-start@p2psofttek.com")
    started = await _start(client, learner)
    assert len(started["questions"]) == 10
    assert "correctChoiceId" not in str(started["questions"])
    assert "keywords" not in str(started["questions"])
    begin = datetime.fromisoformat(started["startedAt"])
    deadline = datetime.fromisoformat(started["deadline"])
    assert timedelta(minutes=44) < deadline - begin <= timedelta(minutes=45)

    again = await _start(client, learner)
    assert again["attemptId"] == started["attemptId"], "one active attempt per learner per assessment"

    missing = await client.post("/v1/assessments/nope/start", headers=_headers(learner))
    assert missing.status_code == 404


async def test_a_known_good_answer_set_passes(client):
    learner = await signup(client, "assess-pass@p2psofttek.com")
    started = await _start(client, learner)
    response = await client.post(
        f"/v1/assessments/{BSA}/submit",
        headers=_headers(learner),
        json={"attempt_id": started["attemptId"], "answers": _perfect_answers(BSA)},
    )
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["scorePercent"] == 100.0
    assert body["passed"] is True
    assert body["late"] is False
    assert len(body["results"]) == 10
    assert all(item["explanation"] for item in body["results"])

    listed = await client.get("/v1/assessments", headers=_headers(learner))
    bsa = next(item for item in listed.json()["assessments"] if item["id"] == BSA)
    assert bsa["latestAttempt"]["status"] == "submitted"
    assert bsa["latestAttempt"]["passed"] is True


async def test_a_known_bad_answer_set_fails(client):
    learner = await signup(client, "assess-fail@p2psofttek.com")
    started = await _start(client, learner)
    bad = {question["id"]: "zzz" for question in get_assessment(BSA)["questions"]}
    response = await client.post(
        f"/v1/assessments/{BSA}/submit",
        headers=_headers(learner),
        json={"attempt_id": started["attemptId"], "answers": bad},
    )
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["scorePercent"] == 0.0
    assert body["passed"] is False


async def test_a_submitted_attempt_cannot_be_resubmitted(client):
    learner = await signup(client, "assess-twice@p2psofttek.com")
    started = await _start(client, learner)
    payload = {"attempt_id": started["attemptId"], "answers": _perfect_answers(BSA)}
    first = await client.post(f"/v1/assessments/{BSA}/submit", headers=_headers(learner), json=payload)
    assert first.status_code == 200
    second = await client.post(f"/v1/assessments/{BSA}/submit", headers=_headers(learner), json=payload)
    assert second.status_code == 409

    other = await signup(client, "assess-other@p2psofttek.com")
    stolen = await client.post(f"/v1/assessments/{BSA}/submit", headers=_headers(other), json=payload)
    assert stolen.status_code == 404, "another learner's attempt is not theirs to submit"


async def test_a_late_submission_is_scored_but_cannot_pass(client):
    learner = await signup(client, "assess-late@p2psofttek.com")
    started = await _start(client, learner)
    # Rebind the engine to this test's event loop before touching the
    # database directly; on Postgres the pooled asyncpg connections belong
    # to the loop that created them (see test_engine_loops.py).
    await dispose_db()
    init_db()
    assert db._sessionmaker is not None
    async with db._sessionmaker() as session:
        attempt = await session.scalar(select(AssessmentAttempt).where(AssessmentAttempt.id == started["attemptId"]))
        assert attempt is not None
        attempt.started_at = datetime.now(timezone.utc) - timedelta(hours=2)
        await session.commit()
    response = await client.post(
        f"/v1/assessments/{BSA}/submit",
        headers=_headers(learner),
        json={"attempt_id": started["attemptId"], "answers": _perfect_answers(BSA)},
    )
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["scorePercent"] == 100.0, "a late paper is still scored"
    assert body["late"] is True
    assert body["passed"] is False, "a late paper cannot pass, however good the answers"


async def test_admins_see_submitted_attempts_and_learners_do_not(client):
    learner = await signup(client, "assess-candidate@p2psofttek.com", name="Candidate")
    admin = await _make_admin(client, "assess-admin@p2psofttek.com", name="Assess Admin")
    started = await _start(client, learner)
    await client.post(
        f"/v1/assessments/{BSA}/submit",
        headers=_headers(learner),
        json={"attempt_id": started["attemptId"], "answers": _perfect_answers(BSA)},
    )

    forbidden = await client.get("/v1/admin/assessments", headers=_headers(learner))
    assert forbidden.status_code == 403

    allowed = await client.get("/v1/admin/assessments", headers=_headers(admin))
    assert allowed.status_code == 200
    rows = [row for row in allowed.json()["attempts"] if row["learnerEmail"] == "assess-candidate@p2psofttek.com"]
    assert len(rows) == 1
    assert rows[0]["assessmentId"] == BSA
    assert rows[0]["scorePercent"] == 100.0
    assert rows[0]["passed"] is True
    assert rows[0]["submittedAt"]


async def _make_org(client, admin: dict, slug: str) -> tuple[str, str]:
    headers = _headers(admin)
    created = await client.post("/v1/orgs", headers=headers, json={"name": slug.title(), "slug": slug})
    assert created.status_code == 201, created.text
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=headers, json={"name": "Team A"})
    assert cohort.status_code == 201, cohort.text
    return org_id, cohort.json()["id"]


async def _join_org(client, admin: dict, org_id: str, cohort_id: str, email: str, make_admin: bool) -> dict:
    invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=_headers(admin),
        json={"cohort_id": cohort_id, "make_admin": make_admin},
    )
    assert invite.status_code == 201, invite.text
    joined = await client.post(
        "/v1/auth/signup",
        json={
            "email": email,
            "password": "super-secret",
            "display_name": email.split("@")[0],
            "invite": invite.json()["token"],
        },
    )
    assert joined.status_code == 201, joined.text
    return joined.json()


async def test_admin_assessments_stay_inside_the_admins_org(client):
    owner = await _make_admin(client, "assess-owner@p2psofttek.com", name="Owner")
    acme_org, acme_cohort = await _make_org(client, owner, "assess-acme")
    beta_org, beta_cohort = await _make_org(client, owner, "assess-beta")
    acme_admin = await _join_org(client, owner, acme_org, acme_cohort, "acme-manager@client.com", make_admin=True)
    acme_learner = await _join_org(client, owner, acme_org, acme_cohort, "acme-learner@client.com", make_admin=False)
    beta_admin = await _join_org(client, owner, beta_org, beta_cohort, "beta-manager@client.com", make_admin=True)

    started = await _start(client, acme_learner)
    submitted = await client.post(
        f"/v1/assessments/{BSA}/submit",
        headers=_headers(acme_learner),
        json={"attempt_id": started["attemptId"], "answers": _perfect_answers(BSA)},
    )
    assert submitted.status_code == 200, submitted.text

    acme_view = await client.get("/v1/admin/assessments", headers=_headers(acme_admin))
    assert acme_view.status_code == 200
    acme_emails = {row["learnerEmail"] for row in acme_view.json()["attempts"]}
    assert "acme-learner@client.com" in acme_emails

    beta_view = await client.get("/v1/admin/assessments", headers=_headers(beta_admin))
    assert beta_view.status_code == 200
    beta_emails = {row["learnerEmail"] for row in beta_view.json()["attempts"]}
    assert "acme-learner@client.com" not in beta_emails
