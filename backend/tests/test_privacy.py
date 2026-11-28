from tests.conftest import signup


async def test_export_includes_learning_data_and_delete_removes_the_account(client):
    learner = await signup(client, "privacy@p2psofttek.com", name="Privacy Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "case design", "correct": 8, "total": 10, "day_label": "Week 1"},
    )
    await client.post(
        "/v1/me/labs",
        headers=headers,
        json={"subject_id": "python", "lesson_id": "first-programs", "lab_id": "count-words", "passed": 2, "total": 3},
    )
    exported = await client.get("/v1/me/export", headers=headers)
    assert exported.status_code == 200, exported.text
    body = exported.json()
    assert body["learner"]["email"] == "privacy@p2psofttek.com"
    assert body["quizzes"][0]["topic"] == "case design"
    assert body["labs"][0]["labId"] == "count-words"
    assert "password" not in exported.text

    deleted = await client.delete("/v1/me", headers=headers)
    assert deleted.status_code == 204
    assert deleted.content == b""
    missing = await client.get("/v1/me", headers=headers)
    assert missing.status_code == 401
    again = await client.get("/v1/me/export", headers=headers)
    assert again.status_code == 401
    login = await client.post(
        "/v1/auth/login",
        json={"email": "privacy@p2psofttek.com", "password": "super-secret"},
    )
    assert login.status_code == 401
