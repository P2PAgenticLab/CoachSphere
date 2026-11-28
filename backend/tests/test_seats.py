from tests.conftest import signup


async def test_invites_stop_when_the_seat_limit_is_full(client):
    admin = await signup(client, "seats-admin@p2psofttek.com", name="Seats Admin")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    created = await client.post(
        "/v1/orgs",
        headers=headers,
        json={"name": "Northwind", "slug": "northwind", "seat_limit": 1},
    )
    assert created.status_code == 201, created.text
    assert created.json()["seatLimit"] == 1
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=headers, json={"name": "Team"})
    first = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": False},
    )
    second = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": False},
    )
    assert first.status_code == 201
    assert second.status_code == 201

    joined = await client.post(
        "/v1/auth/signup",
        json={
            "email": "north-1@client.com",
            "password": "super-secret",
            "display_name": "First",
            "invite": first.json()["token"],
        },
    )
    assert joined.status_code == 201, joined.text
    blocked_signup = await client.post(
        "/v1/auth/signup",
        json={
            "email": "north-2@client.com",
            "password": "super-secret",
            "display_name": "Second",
            "invite": second.json()["token"],
        },
    )
    assert blocked_signup.status_code == 409
    blocked_invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": False},
    )
    assert blocked_invite.status_code == 409

    seats = await client.get(f"/v1/orgs/{org_id}/seats", headers=headers)
    assert seats.status_code == 200
    assert seats.json() == {"orgId": org_id, "limit": 1, "used": 1, "remaining": 0}

    learner = await signup(client, "seat-learner@p2psofttek.com")
    forbidden = await client.get(f"/v1/orgs/{org_id}/seats", headers={"Authorization": f"Bearer {learner['token']}"})
    assert forbidden.status_code == 403
