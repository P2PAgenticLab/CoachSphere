from tests.conftest import signup


async def test_advanced_certificate_verifies_after_month_1(client):
    learner = await signup(client, "advanced-cert@p2psofttek.com", name="Advanced Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    quiz = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final", "taken_on": "2026-11-28"},
    )
    assert quiz.status_code == 201
    early = await client.post("/v1/me/certificates", headers=headers, json={"track": "pega-bsa-advanced"})
    assert early.status_code == 422
    assert early.json()["detail"] == "An advanced certificate follows the month 1 certificate"

    month1 = await client.post("/v1/me/certificates", headers=headers, json={"track": "pega-bsa"})
    assert month1.status_code == 201, month1.text
    issued = await client.post("/v1/me/certificates", headers=headers, json={"track": "pega-bsa-advanced"})
    assert issued.status_code == 201, issued.text
    body = issued.json()
    assert body["title"] == "P2P Agentic AI — Pega BSA Advanced Certificate"
    assert "Advanced" in body["title"]

    verified = await client.get(f"/v1/certificates/{body['id']}")
    assert verified.status_code == 200
    assert verified.json()["title"] == body["title"]
    assert verified.json()["issuer"] == "P2P Softtek LLC"

    pdf = await client.get(f"/v1/certificates/{body['id']}/pdf")
    assert pdf.status_code == 200
    assert b"Advanced" in pdf.content
    assert b"Pega BSA" in pdf.content
    assert b"Issued by P2P Softtek LLC" in pdf.content
