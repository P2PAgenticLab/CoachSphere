from datetime import date, timedelta

from sqlalchemy import select

from app.db import init_db
from app.models import User
from tests.conftest import signup


async def test_signup_hashes_password_and_login_rejects_a_wrong_password(client):
    created = await signup(client, "ada@p2psofttek.com", name="Ada")
    assert created["user"]["email"] == "ada@p2psofttek.com"
    assert "password" not in created["user"]

    init_db()
    from app.db import _sessionmaker

    assert _sessionmaker is not None
    async with _sessionmaker() as session:
        user = await session.scalar(select(User).where(User.email == "ada@p2psofttek.com"))
        assert user is not None
        assert user.password_hash != "super-secret"
        assert user.password_hash.startswith("$argon2")

    bad = await client.post(
        "/v1/auth/login",
        json={"email": "ada@p2psofttek.com", "password": "not-the-password"},
    )
    assert bad.status_code == 401

    good = await client.post(
        "/v1/auth/login",
        json={"email": "ada@p2psofttek.com", "password": "super-secret"},
    )
    assert good.status_code == 200
    assert good.json()["token"]


async def test_quiz_results_stay_on_the_learner_who_wrote_them(client):
    ada = await signup(client, "ada2@p2psofttek.com", name="Ada")
    grace = await signup(client, "grace@p2psofttek.com", name="Grace")

    ada_headers = {"Authorization": f"Bearer {ada['token']}"}
    grace_headers = {"Authorization": f"Bearer {grace['token']}"}
    saved = await client.post(
        "/v1/me/quizzes",
        headers=ada_headers,
        json={"topic": "case design", "correct": 9, "total": 10, "day_label": "Week 1 Monday", "taken_on": "2026-11-28"},
    )
    assert saved.status_code == 201

    ada_board = await client.get("/v1/me/dashboard", headers=ada_headers)
    grace_board = await client.get("/v1/me/dashboard", headers=grace_headers)
    assert ada_board.status_code == 200
    assert ada_board.json()["trend"][0]["score"] == 0.9
    assert grace_board.json()["trend"] == []


async def test_dashboard_rolls_up_plan_quizzes_and_study_time(client):
    learner = await signup(client, "bsa@p2psofttek.com", name="Koteswar")
    headers = {"Authorization": f"Bearer {learner['token']}"}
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
    assert plan.status_code == 201
    # Streak is counted back from today, so the quiz and study dates must be
    # relative to the run date — fixed calendar dates go stale and the
    # streak assertion below starts failing a week later.
    today = date.today()
    yesterday = today - timedelta(days=1)
    await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "case design", "correct": 10, "total": 10, "day_label": "Week 1 Monday", "taken_on": yesterday.isoformat()},
    )
    await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "case design", "correct": 2, "total": 10, "day_label": "Week 1 Tuesday", "taken_on": today.isoformat()},
    )
    await client.post(
        "/v1/me/study",
        headers=headers,
        json={"topic": "case design", "minutes": 90, "studied_on": today.isoformat()},
    )
    board = (await client.get("/v1/me/dashboard", headers=headers)).json()
    assert board["planTitle"] == "4-week Pega BSA"
    assert board["today"]["title"] == "DCO"
    assert board["percentComplete"] == 0.33
    assert board["hoursSpent"] == 1.5
    assert "case design" in board["weakTopics"]
    assert board["finalStatus"]["completed"] is False
    assert board["streak"] >= 1


async def test_admin_lists_learners_and_learners_cannot(client):
    admin = await signup(client, "admin@p2psofttek.com", name="P2P Admin")
    learner = await signup(client, "learner@p2psofttek.com", name="Learner")
    forbidden = await client.get("/v1/admin/learners", headers={"Authorization": f"Bearer {learner['token']}"})
    assert forbidden.status_code == 403
    allowed = await client.get("/v1/admin/learners", headers={"Authorization": f"Bearer {admin['token']}"})
    assert allowed.status_code == 200
    emails = {row["email"] for row in allowed.json()["learners"]}
    assert "learner@p2psofttek.com" in emails
    assert "admin@p2psofttek.com" in emails
