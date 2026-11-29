from tests.conftest import signup


async def test_profile_radar_uses_quiz_and_capstone_scores(client):
    learner = await signup(client, "radar-learner@p2psofttek.com", name="Radar Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    quiz = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "evaluation", "correct": 8, "total": 10, "day_label": "Eval"},
    )
    assert quiz.status_code == 201, quiz.text
    profile = await client.get("/v1/me/profile", headers=headers)
    assert profile.status_code == 200, profile.text
    body = profile.json()
    assert body["learner"] == "Radar Learner"
    skill = next(item for item in body["skills"] if item["id"] == "evals-and-guardrails")
    assert skill["score"] == 0.8
    assert skill["title"]
    stranger = await client.get("/v1/me/profile")
    assert stranger.status_code == 401
