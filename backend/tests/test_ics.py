from tests.conftest import signup


async def test_sprint_plan_downloads_as_ics(client):
    learner = await signup(client, "ics@p2psofttek.com", name="Calendar Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    empty = await client.get("/v1/me/plan.ics", headers=headers)
    assert empty.status_code == 200
    assert empty.headers["content-type"].startswith("text/calendar")
    assert "BEGIN:VCALENDAR" in empty.text
    assert "VEVENT" not in empty.text

    saved = await client.post(
        "/v1/me/plan",
        headers=headers,
        json={
            "title": "4-week Python",
            "days": [
                {"id": "d1", "title": "Functions, loops", "topic": "python", "date": "2026-12-01", "kind": "learn"},
                {"id": "d2", "title": "Tests", "topic": "pytest", "date": "2026-12-02", "kind": "learn"},
            ],
        },
    )
    assert saved.status_code == 201
    calendar = await client.get("/v1/me/plan.ics", headers=headers)
    text = calendar.text
    assert "DTSTART;VALUE=DATE:20261201" in text
    assert "DTSTART;VALUE=DATE:20261202" in text
    assert "Functions\\, loops" in text
    assert text.strip().endswith("END:VCALENDAR")
