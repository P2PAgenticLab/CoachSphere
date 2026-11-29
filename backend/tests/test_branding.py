from tests.conftest import signup


async def test_client_branding_appears_on_the_certificate_and_p2p_stays_the_issuer(client):
    admin = await signup(client, "brand-admin@p2psofttek.com", name="Brand Admin")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    created = await client.post(
        "/v1/orgs",
        headers=headers,
        json={"name": "Harbor", "slug": "harbor-brand", "seat_limit": 10},
    )
    assert created.status_code == 201, created.text
    org_id = created.json()["id"]
    # The admin who created the org is still in P2P. Move the check to that org's admin via invite.
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=headers, json={"name": "Harbor team"})
    invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": True},
    )
    harbor = await client.post(
        "/v1/auth/signup",
        json={
            "email": "harbor-admin@client.example",
            "password": "super-secret",
            "display_name": "Harbor Admin",
            "invite": invite.json()["token"],
        },
    )
    assert harbor.status_code == 201, harbor.text
    harbor_headers = {"Authorization": f"Bearer {harbor.json()['token']}"}
    branded = await client.patch(
        f"/v1/orgs/{org_id}/branding",
        headers=harbor_headers,
        json={"brand_name": "Harbor Learning", "logo_url": "https://example.com/harbor.png", "brand_color": "#1F4D3A"},
    )
    assert branded.status_code == 200, branded.text
    assert branded.json()["issuer"] == "P2P Softtek LLC"
    refused = await client.patch(
        f"/v1/orgs/{org_id}/branding",
        headers=harbor_headers,
        json={"brand_color": "green"},
    )
    assert refused.status_code == 422

    learner = await client.post(
        "/v1/auth/signup",
        json={
            "email": "harbor-learner@client.example",
            "password": "super-secret",
            "display_name": "Harbor Learner",
            "invite": (
                await client.post(
                    f"/v1/orgs/{org_id}/invites",
                    headers=harbor_headers,
                    json={"cohort_id": cohort.json()["id"]},
                )
            ).json()["token"],
        },
    )
    assert learner.status_code == 201, learner.text
    learner_headers = {"Authorization": f"Bearer {learner.json()['token']}"}
    quiz = await client.post(
        "/v1/me/quizzes",
        headers=learner_headers,
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final"},
    )
    assert quiz.status_code == 201, quiz.text
    issued = await client.post("/v1/me/certificates", headers=learner_headers, json={"track": "pega-bsa"})
    assert issued.status_code == 201, issued.text
    verified = await client.get(f"/v1/certificates/{issued.json()['id']}")
    body = verified.json()
    assert body["issuer"] == "P2P Softtek LLC"
    assert body["brandName"] == "Harbor Learning"
    assert body["logoUrl"] == "https://example.com/harbor.png"
    assert body["brandColor"] == "#1F4D3A"
    pdf = await client.get(f"/v1/certificates/{issued.json()['id']}/pdf")
    assert b"Prepared for Harbor Learning" in pdf.content
    assert b"Issued by P2P Softtek LLC" in pdf.content
