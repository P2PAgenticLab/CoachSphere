from tests.conftest import signup


async def test_final_score_issues_a_pdf_that_can_be_verified(client):
    low_user = await signup(client, "low@p2psofttek.com", name="Low")
    low_headers = {"Authorization": f"Bearer {low_user['token']}"}
    low = await client.post(
        "/v1/me/quizzes",
        headers=low_headers,
        json={"topic": "final", "correct": 7, "total": 10, "day_label": "Final", "taken_on": "2026-11-28"},
    )
    assert low.status_code == 201
    refused = await client.post("/v1/me/certificates", headers=low_headers)
    assert refused.status_code == 422

    learner = await signup(client, "cert@p2psofttek.com", name="Koteswar")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    passed = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final", "taken_on": "2026-11-28"},
    )
    assert passed.status_code == 201
    issued = await client.post("/v1/me/certificates", headers=headers)
    assert issued.status_code == 201
    body = issued.json()
    assert body["title"].startswith("P2P Agentic AI")
    assert body["score"] == 0.8

    verified = await client.get(f"/v1/certificates/{body['id']}")
    assert verified.status_code == 200
    assert verified.json()["learner"] == "Koteswar"
    assert verified.json()["issuer"] == "P2P Softtek LLC"

    pdf = await client.get(f"/v1/certificates/{body['id']}/pdf")
    assert pdf.status_code == 200
    assert pdf.headers["content-type"] == "application/pdf"
    payload = pdf.content
    assert payload.startswith(b"%PDF")
    assert b"P2P Agentic AI" in payload
    assert b"Koteswar" in payload
    assert body["id"].encode() in payload

    missing = await client.get("/v1/certificates/missing-id")
    assert missing.status_code == 404
