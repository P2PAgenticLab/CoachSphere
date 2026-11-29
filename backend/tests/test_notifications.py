from datetime import date

from tests.conftest import signup


async def test_plan_day_mentor_comment_and_certificate_show_in_the_center(client):
    admin = await signup(client, "note-admin@p2psofttek.com", name="Note Admin")
    mentor = await signup(client, "note-mentor@p2psofttek.com", name="Note Mentor")
    learner = await signup(client, "note-learner@p2psofttek.com", name="Note Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    admin_headers = {"Authorization": f"Bearer {admin['token']}"}
    today = date.today().isoformat()
    plan = await client.post(
        "/v1/me/plan",
        headers=headers,
        json={
            "title": "Notice plan",
            "days": [{"id": "d1", "title": "Case design", "topic": "case", "date": today, "kind": "learn"}],
        },
    )
    assert plan.status_code == 201, plan.text
    listed = await client.get("/v1/me/notifications", headers=headers)
    assert listed.status_code == 200, listed.text
    kinds = {item["kind"] for item in listed.json()["notifications"]}
    assert "plan_day" in kinds
    plan_note = next(item for item in listed.json()["notifications"] if item["kind"] == "plan_day")
    assert plan_note["title"] == "Case design"
    assert plan_note["read"] is False

    granted = await client.post("/v1/admin/mentors", headers=admin_headers, json={"email": "note-mentor@p2psofttek.com"})
    assert granted.status_code == 200, granted.text
    assigned = await client.post(
        "/v1/admin/assignments",
        headers=admin_headers,
        json={"mentor_email": "note-mentor@p2psofttek.com", "learner_email": "note-learner@p2psofttek.com"},
    )
    assert assigned.status_code == 201, assigned.text
    comment = await client.post(
        "/v1/mentor/comments",
        headers={"Authorization": f"Bearer {mentor['token']}"},
        json={"learner_email": "note-learner@p2psofttek.com", "target": "plan", "body": "Look at the grain."},
    )
    assert comment.status_code == 201, comment.text

    quiz = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "final", "correct": 8, "total": 10, "day_label": "Final"},
    )
    assert quiz.status_code == 201, quiz.text
    issued = await client.post("/v1/me/certificates", headers=headers, json={"track": "pega-bsa"})
    assert issued.status_code == 201, issued.text

    again = await client.get("/v1/me/notifications", headers=headers)
    kinds = {item["kind"] for item in again.json()["notifications"]}
    assert kinds >= {"plan_day", "mentor_comment", "certificate"}
    comment_note = next(item for item in again.json()["notifications"] if item["kind"] == "mentor_comment")
    marked = await client.post(f"/v1/me/notifications/{comment_note['id']}/read", headers=headers)
    assert marked.status_code == 200
    assert marked.json()["read"] is True
    stranger = await signup(client, "note-stranger@p2psofttek.com", name="Stranger")
    hidden = await client.post(
        f"/v1/me/notifications/{comment_note['id']}/read",
        headers={"Authorization": f"Bearer {stranger['token']}"},
    )
    assert hidden.status_code == 404
    cleared = await client.post("/v1/me/notifications/read-all", headers=headers)
    assert cleared.status_code == 200
    assert cleared.json()["updated"] >= 1
    after = await client.get("/v1/me/notifications", headers=headers)
    assert all(item["read"] for item in after.json()["notifications"])
