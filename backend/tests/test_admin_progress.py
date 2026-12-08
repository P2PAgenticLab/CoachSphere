from datetime import date, timedelta

from tests.conftest import signup

ADMIN_EMAIL = "progress-admin@p2psofttek.com"


async def _admin(client) -> dict:
    # The test database is shared across tests, so the admin may already
    # exist from an earlier test in this file: sign up once, log in after.
    response = await client.post(
        "/v1/auth/signup",
        json={"email": ADMIN_EMAIL, "password": "super-secret", "display_name": "P2P Admin"},
    )
    if response.status_code == 409:
        response = await client.post(
            "/v1/auth/login", json={"email": ADMIN_EMAIL, "password": "super-secret"}
        )
    assert response.status_code in (200, 201), response.text
    return response.json()


async def _learner_with_progress(client, email: str, name: str = "Progress Learner") -> dict:
    learner = await signup(client, email, name=name)
    headers = {"Authorization": f"Bearer {learner['token']}"}
    today = date.today()
    yesterday = today - timedelta(days=1)
    plan = await client.post(
        "/v1/me/plan",
        headers=headers,
        json={
            "title": "4-week Pega BSA",
            "days": [
                {"id": "d1", "title": "Case design", "topic": "case design", "date": "2026-11-27", "kind": "learn", "completed": True},
                {"id": "d2", "title": "DCO", "topic": "dco", "date": "2026-11-28", "kind": "learn", "completed": False},
                {"id": "final", "title": "Final", "topic": "cpba", "date": "2026-12-24", "kind": "final", "completed": False},
            ],
        },
    )
    assert plan.status_code == 201, plan.text
    quiz = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "case design", "correct": 2, "total": 10, "day_label": "Week 1 Tuesday", "taken_on": today.isoformat()},
    )
    assert quiz.status_code == 201, quiz.text
    study = await client.post(
        "/v1/me/study",
        headers=headers,
        json={"topic": "case design", "minutes": 90, "studied_on": yesterday.isoformat()},
    )
    assert study.status_code == 201, study.text
    return learner


async def test_admin_opens_a_learners_dashboard(client):
    admin = await _admin(client)
    learner = await _learner_with_progress(client, "drilldown@p2psofttek.com")
    admin_headers = {"Authorization": f"Bearer {admin['token']}"}
    learner_headers = {"Authorization": f"Bearer {learner['token']}"}

    own = await client.get("/v1/me/dashboard", headers=learner_headers)
    assert own.status_code == 200, own.text

    opened = await client.get(f"/v1/admin/learners/{learner['user']['id']}/dashboard", headers=admin_headers)
    assert opened.status_code == 200, opened.text
    board = opened.json()
    assert board["id"] == learner["user"]["id"]
    assert board["email"] == "drilldown@p2psofttek.com"
    assert board["displayName"] == "Progress Learner"
    assert board["planTitle"] == "4-week Pega BSA"
    assert board["percentComplete"] == own.json()["percentComplete"]
    assert board["streak"] == own.json()["streak"]
    assert board["hoursSpent"] == 1.5
    assert "case design" in board["weakTopics"]
    assert board["dueReviews"] == own.json()["dueReviews"]
    assert board["certificate"] is None


async def test_admin_learner_rows_carry_the_plan_title(client):
    admin = await _admin(client)
    await _learner_with_progress(client, "rowplan@p2psofttek.com")
    rows = await client.get(
        "/v1/admin/learners", headers={"Authorization": f"Bearer {admin['token']}"}
    )
    assert rows.status_code == 200, rows.text
    by_email = {row["email"]: row for row in rows.json()["learners"]}
    assert by_email["rowplan@p2psofttek.com"]["planTitle"] == "4-week Pega BSA"


async def test_non_admin_and_other_learners_cannot_open_the_dashboard(client):
    learner = await _learner_with_progress(client, "owner@p2psofttek.com")
    other = await signup(client, "peer@p2psofttek.com", name="Peer")
    target = learner["user"]["id"]

    own_record = await client.get(
        f"/v1/admin/learners/{target}/dashboard",
        headers={"Authorization": f"Bearer {learner['token']}"},
    )
    assert own_record.status_code == 403

    peer_record = await client.get(
        f"/v1/admin/learners/{target}/dashboard",
        headers={"Authorization": f"Bearer {other['token']}"},
    )
    assert peer_record.status_code == 403


async def test_admin_gets_404_for_a_missing_learner(client):
    admin = await _admin(client)
    missing = await client.get(
        "/v1/admin/learners/no-such-learner/dashboard",
        headers={"Authorization": f"Bearer {admin['token']}"},
    )
    assert missing.status_code == 404


async def test_org_admin_only_opens_learners_in_their_org(client):
    creator = await _admin(client)
    creator_headers = {"Authorization": f"Bearer {creator['token']}"}
    created = await client.post("/v1/orgs", headers=creator_headers, json={"name": "Acme Progress", "slug": "acme-progress"})
    assert created.status_code == 201, created.text
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=creator_headers, json={"name": "Team A"})
    assert cohort.status_code == 201, cohort.text
    cohort_id = cohort.json()["id"]

    async def join(email: str, name: str, make_admin: bool) -> dict:
        invite = await client.post(
            f"/v1/orgs/{org_id}/invites",
            headers=creator_headers,
            json={"cohort_id": cohort_id, "make_admin": make_admin},
        )
        assert invite.status_code == 201, invite.text
        joined = await client.post(
            "/v1/auth/signup",
            json={
                "email": email,
                "password": "super-secret",
                "display_name": name,
                "invite": invite.json()["token"],
            },
        )
        assert joined.status_code == 201, joined.text
        return joined.json()

    acme_admin = await join("progress-acme-admin@client.com", "Acme Admin", True)
    acme_learner = await join("progress-acme-learner@client.com", "Acme Learner", False)
    outsider = await _learner_with_progress(client, "outsider@p2psofttek.com", name="Outsider")
    acme_headers = {"Authorization": f"Bearer {acme_admin['token']}"}

    inside = await client.get(
        f"/v1/admin/learners/{acme_learner['user']['id']}/dashboard", headers=acme_headers
    )
    assert inside.status_code == 200, inside.text
    assert inside.json()["email"] == "progress-acme-learner@client.com"

    outside = await client.get(
        f"/v1/admin/learners/{outsider['user']['id']}/dashboard", headers=acme_headers
    )
    assert outside.status_code == 404
