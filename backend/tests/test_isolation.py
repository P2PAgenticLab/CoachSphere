from tests.conftest import signup


async def test_plans_intakes_and_certificates_stay_with_their_learner(client):
    ada = await signup(client, "ada.iso@p2psofttek.com", name="Ada")
    grace = await signup(client, "grace.iso@p2psofttek.com", name="Grace")
    ada_headers = {"Authorization": f"Bearer {ada['token']}"}
    grace_headers = {"Authorization": f"Bearer {grace['token']}"}

    intake = await client.put(
        "/v1/me/intake",
        headers=ada_headers,
        json={"answers": {"profileText": "Ada only", "targetRole": "Pega BSA"}},
    )
    assert intake.status_code == 200

    plan = await client.post(
        "/v1/me/plan",
        headers=ada_headers,
        json={
            "title": "Ada plan",
            "days": [
                {"id": "d1", "title": "Case design", "topic": "case design", "date": "2026-11-28", "kind": "learn", "completed": False},
            ],
        },
    )
    assert plan.status_code == 201

    quiz = await client.post(
        "/v1/me/quizzes",
        headers=ada_headers,
        json={"topic": "final", "correct": 9, "total": 10, "day_label": "Final", "taken_on": "2026-11-28"},
    )
    assert quiz.status_code == 201
    issued = await client.post("/v1/me/certificates", headers=ada_headers)
    assert issued.status_code == 201

    ada_board = (await client.get("/v1/me/dashboard", headers=ada_headers)).json()
    grace_board = (await client.get("/v1/me/dashboard", headers=grace_headers)).json()
    assert ada_board["planTitle"] == "Ada plan"
    assert ada_board["learner"] == "Ada"
    assert ada_board["certificate"]["id"] == issued.json()["id"]
    assert grace_board["planTitle"] is None
    assert grace_board["trend"] == []
    assert grace_board["certificate"] is None
    assert grace_board["learner"] == "Grace"

    wrong = await client.post(
        "/v1/me/quizzes",
        headers=ada_headers,
        json={"topic": "final", "correct": 11, "total": 10, "day_label": "Final", "taken_on": "2026-11-28"},
    )
    assert wrong.status_code == 422
