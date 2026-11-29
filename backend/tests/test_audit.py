from tests.conftest import signup


async def test_audit_log_records_invites_roles_and_certificates_inside_the_org(client):
    admin = await signup(client, "audit-admin@p2psofttek.com", name="Audit Admin")
    learner = await signup(client, "audit-learner@p2psofttek.com", name="Audit Learner")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    cohort = await client.post("/v1/orgs/org-p2p/cohorts", headers=headers, json={"name": "Audit team"})
    assert cohort.status_code == 201, cohort.text
    invite = await client.post(
        "/v1/orgs/org-p2p/invites",
        headers=headers,
        json={"cohort_id": cohort.json()["id"]},
    )
    assert invite.status_code == 201, invite.text
    granted = await client.post("/v1/admin/mentors", headers=headers, json={"email": "audit-learner@p2psofttek.com"})
    assert granted.status_code == 200, granted.text
    quiz = await client.post(
        "/v1/me/quizzes",
        headers={"Authorization": f"Bearer {learner['token']}"},
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final"},
    )
    assert quiz.status_code == 201, quiz.text
    issued = await client.post(
        "/v1/me/certificates",
        headers={"Authorization": f"Bearer {learner['token']}"},
        json={"track": "pega-bsa"},
    )
    assert issued.status_code == 201, issued.text
    listed = await client.get("/v1/admin/audit", headers=headers)
    assert listed.status_code == 200, listed.text
    actions = {item["action"] for item in listed.json()["events"]}
    assert {"invite", "role", "certificate"} <= actions
    csv = await client.get("/v1/admin/audit.csv", headers=headers)
    assert csv.text.startswith("time,actor,action,detail\n")
    assert "invite" in csv.text
    hidden = await client.get("/v1/admin/audit", headers={"Authorization": f"Bearer {learner['token']}"})
    assert hidden.status_code == 403
