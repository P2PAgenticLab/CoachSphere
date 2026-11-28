from tests.conftest import signup


async def test_lab_score_is_stored_and_shown_on_the_dashboard(client):
    learner = await signup(client, "labs@p2psofttek.com", name="Lab Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    saved = await client.post(
        "/v1/me/labs",
        headers=headers,
        json={"subject_id": "python", "lesson_id": "first-programs", "lab_id": "count-words", "passed": 2, "total": 3},
    )
    assert saved.status_code == 201
    assert saved.json()["score"] == 2 / 3
    later = await client.post(
        "/v1/me/labs",
        headers=headers,
        json={"subject_id": "python", "lesson_id": "first-programs", "lab_id": "count-words", "passed": 3, "total": 3},
    )
    assert later.status_code == 201
    board = (await client.get("/v1/me/dashboard", headers=headers)).json()
    assert board["labs"] == [
        {"lessonId": "first-programs", "labId": "count-words", "passed": 3, "total": 3, "score": 1.0}
    ]
    rejected = await client.post(
        "/v1/me/labs",
        headers=headers,
        json={"subject_id": "python", "lesson_id": "first-programs", "lab_id": "count-words", "passed": 4, "total": 3},
    )
    assert rejected.status_code == 422
