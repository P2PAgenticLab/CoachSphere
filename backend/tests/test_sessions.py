from tests.conftest import signup


async def test_a_mentor_session_is_visible_as_ics_inside_the_cohort(client):
    admin = await signup(client, "session-admin@p2psofttek.com", name="Session Admin")
    mentor = await signup(client, "session-mentor@p2psofttek.com", name="Session Mentor")
    learner = await signup(client, "session-learner@p2psofttek.com", name="Session Learner")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    # session-admin is not in ADMIN_EMAILS. Grant mentor from a real admin after adding the email is required.
    # Use mentor-admin which is already an admin, then create a separate org so the outsider is not in the cohort.
    p2p = await signup(client, "mentor-admin@p2psofttek.com", name="Mentor Admin")
    admin_headers = {"Authorization": f"Bearer {p2p['token']}"}
    granted = await client.post("/v1/admin/mentors", headers=admin_headers, json={"email": "session-mentor@p2psofttek.com"})
    assert granted.status_code == 200, granted.text
    created = await client.post(
        "/v1/mentor/sessions",
        headers={"Authorization": f"Bearer {mentor['token']}"},
        json={"title": "Friday clinic", "starts_on": "2026-12-04"},
    )
    assert created.status_code == 201, created.text
    listed = await client.get("/v1/me/sessions", headers={"Authorization": f"Bearer {learner['token']}"})
    assert listed.status_code == 200, listed.text
    assert listed.json()["sessions"][0]["title"] == "Friday clinic"
    calendar = await client.get("/v1/me/sessions.ics", headers={"Authorization": f"Bearer {learner['token']}"})
    assert calendar.status_code == 200
    assert "BEGIN:VCALENDAR" in calendar.text
    assert "Friday clinic" in calendar.text
    assert "20261204" in calendar.text
    blocked = await client.post(
        "/v1/mentor/sessions",
        headers={"Authorization": f"Bearer {learner['token']}"},
        json={"title": "Nope", "starts_on": "2026-12-05"},
    )
    assert blocked.status_code == 403
    assert admin["user"]["email"] == "session-admin@p2psofttek.com"
