from tests.conftest import signup


async def test_leaderboard_is_opt_in_and_stays_inside_the_org(client):
    visible = await signup(client, "board-visible@p2psofttek.com", name="Visible Learner")
    hidden = await signup(client, "board-hidden@p2psofttek.com", name="Hidden Learner")
    visible_headers = {"Authorization": f"Bearer {visible['token']}"}
    hidden_headers = {"Authorization": f"Bearer {hidden['token']}"}
    opted = await client.put("/v1/me/leaderboard", headers=visible_headers, json={"opt_in": True})
    assert opted.status_code == 200
    assert opted.json()["optIn"] is True
    await client.post(
        "/v1/me/quizzes",
        headers=visible_headers,
        json={"topic": "case design", "correct": 8, "total": 10, "day_label": "Today"},
    )
    board = await client.get("/v1/me/leaderboard", headers=hidden_headers)
    assert board.status_code == 200
    names = [item["displayName"] for item in board.json()["entries"]]
    assert names == ["Visible Learner"]
    assert board.json()["entries"][0]["streak"] >= 1

    admin = await signup(client, "board-admin@p2psofttek.com", name="Board Admin")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    created = await client.post("/v1/orgs", headers=headers, json={"name": "Ledger", "slug": "ledger", "seat_limit": 5})
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=headers, json={"name": "Team"})
    invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": False},
    )
    other = await client.post(
        "/v1/auth/signup",
        json={
            "email": "ledger-learner@client.com",
            "password": "super-secret",
            "display_name": "Ledger Learner",
            "invite": invite.json()["token"],
        },
    )
    other_headers = {"Authorization": f"Bearer {other.json()['token']}"}
    await client.put("/v1/me/leaderboard", headers=other_headers, json={"opt_in": True})
    p2p_names = [item["displayName"] for item in (await client.get("/v1/me/leaderboard", headers=visible_headers)).json()["entries"]]
    other_names = [item["displayName"] for item in (await client.get("/v1/me/leaderboard", headers=other_headers)).json()["entries"]]
    assert "Ledger Learner" not in p2p_names
    assert other_names == ["Ledger Learner"]
    assert "Visible Learner" not in other_names
