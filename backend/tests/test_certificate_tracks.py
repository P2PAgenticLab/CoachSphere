from tests.conftest import signup

TRACKS = {
    "python": "P2P Agentic AI — Python Certificate",
    "pega-bsa": "P2P Agentic AI — Pega BSA Certificate",
    "pega-csa": "P2P Agentic AI — Pega CSA Certificate",
    "agentic-ai": "P2P Agentic AI — Agentic AI Certificate",
}


async def test_each_track_has_its_own_certificate_title(client):
    for track, title in TRACKS.items():
        created = await signup(client, f"{track}@p2psofttek.com", name="Koteswar")
        headers = {"Authorization": f"Bearer {created['token']}"}
        quiz = await client.post(
            "/v1/me/quizzes",
            headers=headers,
            json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final"},
        )
        assert quiz.status_code == 201
        issued = await client.post("/v1/me/certificates", headers=headers, json={"track": track})
        assert issued.status_code == 201, issued.text
        assert issued.json()["title"] == title
        pdf = await client.get(f"/v1/certificates/{issued.json()['id']}/pdf")
        assert title.split("—", 1)[1].strip().encode() in pdf.content

    created = await signup(client, "unknown-track@p2psofttek.com")
    headers = {"Authorization": f"Bearer {created['token']}"}
    await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final"},
    )
    refused = await client.post("/v1/me/certificates", headers=headers, json={"track": "snowflake"})
    assert refused.status_code == 422
