from tests.conftest import signup


async def test_mentor_sees_only_assigned_learners_in_the_org(client):
    admin = await signup(client, "mentor-admin@p2psofttek.com", name="Mentor Admin")
    mentor = await signup(client, "mentor-person@p2psofttek.com", name="Mentor")
    learner = await signup(client, "mentor-learner@p2psofttek.com", name="Assigned")
    outsider = await signup(client, "mentor-outsider@p2psofttek.com", name="Outsider")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    granted = await client.post("/v1/admin/mentors", headers=headers, json={"email": "mentor-person@p2psofttek.com"})
    assert granted.status_code == 200, granted.text
    assigned = await client.post(
        "/v1/admin/assignments",
        headers=headers,
        json={"mentor_email": "mentor-person@p2psofttek.com", "learner_email": "mentor-learner@p2psofttek.com"},
    )
    assert assigned.status_code == 201, assigned.text

    created = await client.post("/v1/orgs", headers=headers, json={"name": "Other", "slug": "other-mentor", "seat_limit": 5})
    org_id = created.json()["id"]
    cohort = await client.post(f"/v1/orgs/{org_id}/cohorts", headers=headers, json={"name": "Team"})
    invite = await client.post(
        f"/v1/orgs/{org_id}/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"], "make_admin": True},
    )
    other_admin = await client.post(
        "/v1/auth/signup",
        json={
            "email": "other-mentor-admin@client.com",
            "password": "super-secret",
            "display_name": "Other Admin",
            "invite": invite.json()["token"],
        },
    )
    cross = await client.post(
        "/v1/admin/mentors",
        headers={"Authorization": f"Bearer {other_admin.json()['token']}"},
        json={"email": "mentor-person@p2psofttek.com"},
    )
    assert cross.status_code == 404

    mentor_headers = {"Authorization": f"Bearer {mentor['token']}"}
    listed = await client.get("/v1/mentor/learners", headers=mentor_headers)
    assert listed.status_code == 200
    assert [row["email"] for row in listed.json()["learners"]] == ["mentor-learner@p2psofttek.com"]
    note = await client.post(
        "/v1/mentor/comments",
        headers=mentor_headers,
        json={"learner_email": "mentor-learner@p2psofttek.com", "target": "capstone", "body": "Add the grain."},
    )
    assert note.status_code == 201, note.text
    refused = await client.post(
        "/v1/mentor/comments",
        headers=mentor_headers,
        json={"learner_email": "mentor-outsider@p2psofttek.com", "target": "plan", "body": "No."},
    )
    assert refused.status_code == 403
    learner_headers = {"Authorization": f"Bearer {learner['token']}"}
    forbidden = await client.get("/v1/mentor/learners", headers=learner_headers)
    assert forbidden.status_code == 403
    assert outsider["user"]["email"] == "mentor-outsider@p2psofttek.com"
