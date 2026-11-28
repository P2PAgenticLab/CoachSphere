from tests.conftest import signup


async def test_admins_only_see_their_own_org(client):
    p2p_admin = await signup(client, "org-admin@p2psofttek.com", name="P2P Admin")
    p2p_learner = await signup(client, "p2p-learner@p2psofttek.com", name="P2P Learner")
    admin_headers = {"Authorization": f"Bearer {p2p_admin['token']}"}

    created = await client.post("/v1/orgs", headers=admin_headers, json={"name": "Acme", "slug": "acme"})
    assert created.status_code == 201, created.text
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=admin_headers, json={"name": "Team A"})
    assert cohort.status_code == 201, cohort.text
    invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=admin_headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": True},
    )
    assert invite.status_code == 201, invite.text
    assert invite.json()["path"].startswith("/signup?invite=")

    client_admin = await client.post(
        "/v1/auth/signup",
        json={
            "email": "acme-admin@client.com",
            "password": "super-secret",
            "display_name": "Acme Admin",
            "invite": invite.json()["token"],
        },
    )
    assert client_admin.status_code == 201, client_admin.text
    assert client_admin.json()["user"]["isAdmin"] is True

    p2p_view = await client.get("/v1/admin/learners", headers=admin_headers)
    p2p_emails = {row["email"] for row in p2p_view.json()["learners"]}
    assert "p2p-learner@p2psofttek.com" in p2p_emails
    assert "acme-admin@client.com" not in p2p_emails

    client_view = await client.get(
        "/v1/admin/learners",
        headers={"Authorization": f"Bearer {client_admin.json()['token']}"},
    )
    client_emails = {row["email"] for row in client_view.json()["learners"]}
    assert client_emails == {"acme-admin@client.com"}

    bad = await client.post(
        "/v1/auth/signup",
        json={
            "email": "nobody@client.com",
            "password": "super-secret",
            "display_name": "Nobody",
            "invite": "not-a-token",
        },
    )
    assert bad.status_code == 404
