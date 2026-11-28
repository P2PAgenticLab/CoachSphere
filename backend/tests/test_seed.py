from app.db import _sessionmaker
from app.seed import DEMO_EMAIL, DEMO_PASSWORD, seed_demo


async def test_seed_demo_learner_can_sign_in_and_is_idempotent(client):
    assert _sessionmaker is not None
    async with _sessionmaker() as session:
        first = await seed_demo(session)
    async with _sessionmaker() as session:
        second = await seed_demo(session)
    assert first == second

    login = await client.post("/v1/auth/login", json={"email": DEMO_EMAIL, "password": DEMO_PASSWORD})
    assert login.status_code == 200
    token = login.json()["token"]
    board = await client.get("/v1/me/dashboard", headers={"Authorization": f"Bearer {token}"})
    body = board.json()
    assert body["learner"] == "Koteswar"
    assert body["planTitle"] == "4-week Pega BSA"
    assert body["certificate"]["score"] == 0.8
    assert body["trend"][0]["score"] == 0.8
