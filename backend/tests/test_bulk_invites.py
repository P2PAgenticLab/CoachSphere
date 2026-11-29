from tests.conftest import signup


async def test_admin_bulk_invite_returns_a_path_per_email(client):
    admin = await signup(client, "bulk-admin@p2psofttek.com", name="Bulk Admin")
    learner = await signup(client, "bulk-learner@p2psofttek.com", name="Bulk Learner")
    headers = {"Authorization": f"Bearer {admin['token']}", "Content-Type": "text/csv"}
    created = await client.post(
        "/v1/admin/invites.csv",
        headers=headers,
        content="email\none@client.example\ntwo@client.example\n",
    )
    assert created.status_code == 200, created.text
    assert created.headers["content-type"].startswith("text/csv")
    lines = created.text.strip().splitlines()
    assert lines[0] == "email,path"
    assert lines[1].startswith("one@client.example,/signup?invite=")
    assert lines[2].startswith("two@client.example,/signup?invite=")
    token = lines[1].split("invite=")[1]
    joined = await client.post(
        "/v1/auth/signup",
        json={"email": "one@client.example", "password": "super-secret", "display_name": "One", "invite": token},
    )
    assert joined.status_code == 201, joined.text
    refused = await client.post(
        "/v1/admin/invites.csv",
        headers={"Authorization": f"Bearer {learner['token']}", "Content-Type": "text/csv"},
        content="email\nthree@client.example\n",
    )
    assert refused.status_code == 403
    bad = await client.post("/v1/admin/invites.csv", headers=headers, content="email\nnot-an-email\n")
    assert bad.status_code == 422
