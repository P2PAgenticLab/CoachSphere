from tests.conftest import signup


async def test_month2_opens_only_after_the_month1_certificate(client):
    learner = await signup(client, "month2-learner@p2psofttek.com", name="Month Two")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    blocked = await client.post("/v1/me/plan/month2", headers=headers, json={"role": "pega-bsa"})
    assert blocked.status_code == 403
    assert blocked.json()["detail"] == "Month 2 opens after the month 1 certificate"

    unknown = await client.post("/v1/me/plan/month2", headers=headers, json={"role": "job-seeker"})
    assert unknown.status_code == 422

    passed = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final", "taken_on": "2026-11-28"},
    )
    assert passed.status_code == 201
    issued = await client.post("/v1/me/certificates", headers=headers, json={"track": "pega-bsa"})
    assert issued.status_code == 201
    assert issued.json()["title"] == "P2P Agentic AI — Pega BSA Certificate"

    opened = await client.post("/v1/me/plan/month2", headers=headers, json={"role": "pega-bsa"})
    assert opened.status_code == 201, opened.text
    body = opened.json()
    assert body["title"] == "Month 2 — Pega BSA"
    assert len(body["days"]) == 21
    assert body["days"][-1]["kind"] == "final"
    assert isinstance(body["distinct"], bool)
    learn = [day["topic"] for day in body["days"] if day["kind"] == "learn"]
    if body["distinct"]:
        assert len(set(learn)) == 16

    python_blocked = await client.post("/v1/me/plan/month2", headers=headers, json={"role": "python-developer"})
    assert python_blocked.status_code == 403

    board = await client.get("/v1/me/dashboard", headers=headers)
    assert board.json()["planTitle"] == "Month 2 — Pega BSA"
