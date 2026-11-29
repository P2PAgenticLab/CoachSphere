from tests.conftest import signup


async def test_admin_learner_list_is_paged(client):
    admin = await signup(client, "page-admin@p2psofttek.com", name="Page Admin")
    await signup(client, "page-one@p2psofttek.com", name="One")
    await signup(client, "page-two@p2psofttek.com", name="Two")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    page = await client.get("/v1/admin/learners?limit=1&offset=0", headers=headers)
    assert page.status_code == 200, page.text
    body = page.json()
    assert body["limit"] == 1
    assert body["offset"] == 0
    assert body["total"] >= 3
    assert len(body["learners"]) == 1
    second = await client.get("/v1/admin/learners?limit=1&offset=1", headers=headers)
    assert second.json()["learners"][0]["email"] != body["learners"][0]["email"]
