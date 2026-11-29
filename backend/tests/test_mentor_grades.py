from tests.conftest import signup


async def test_mentor_grades_show_on_the_learner_dashboard(client):
    admin = await signup(client, "grade-admin@p2psofttek.com", name="Grade Admin")
    mentor = await signup(client, "grade-mentor@p2psofttek.com", name="Grade Mentor")
    learner = await signup(client, "grade-learner@p2psofttek.com", name="Grade Learner")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    granted = await client.post("/v1/admin/mentors", headers=headers, json={"email": "grade-mentor@p2psofttek.com"})
    assert granted.status_code == 200, granted.text
    assigned = await client.post(
        "/v1/admin/assignments",
        headers=headers,
        json={"mentor_email": "grade-mentor@p2psofttek.com", "learner_email": "grade-learner@p2psofttek.com"},
    )
    assert assigned.status_code == 201, assigned.text

    mentor_headers = {"Authorization": f"Bearer {mentor['token']}"}
    rubric = {
        "learner_email": "grade-learner@p2psofttek.com",
        "target_id": "capstone-pega-bsa",
        "situation": "The sponsor asked for one case.",
        "task": "Name the outcome.",
        "action": "Played the path back.",
        "result": "The scope was agreed.",
        "comment": "The four beats are present.",
    }
    capstone = await client.post(
        "/v1/mentor/grades",
        headers=mentor_headers,
        json={**rubric, "target": "capstone"},
    )
    assert capstone.status_code == 201, capstone.text
    interview = await client.post(
        "/v1/mentor/grades",
        headers=mentor_headers,
        json={**rubric, "target": "interview", "target_id": "pega-bsa"},
    )
    assert interview.status_code == 201, interview.text

    stranger = await client.post(
        "/v1/mentor/grades",
        headers={"Authorization": f"Bearer {learner['token']}"},
        json={**rubric, "target": "capstone", "learner_email": "grade-mentor@p2psofttek.com"},
    )
    assert stranger.status_code == 403

    board = await client.get("/v1/me/dashboard", headers={"Authorization": f"Bearer {learner['token']}"})
    assert board.status_code == 200, board.text
    feedback = board.json()["mentorFeedback"]
    assert {item["target"] for item in feedback} == {"capstone", "interview"}
    assert feedback[0]["comment"] == "The four beats are present."
    assert feedback[0]["situation"].startswith("The sponsor")
