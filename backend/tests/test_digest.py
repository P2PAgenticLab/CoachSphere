from app.config import Settings
from app.reminders import deliver_digest
from tests.conftest import signup


async def test_admin_and_mentor_digests_stay_in_the_org_and_email_waits_for_smtp(client):
    """Admins and mentors read the digest. Mail waits until SMTP is set."""
    admin = await signup(client, "digest-admin@p2psofttek.com", name="Digest Admin")
    mentor = await signup(client, "digest-mentor@p2psofttek.com", name="Digest Mentor")
    learner = await signup(client, "digest-learner@p2psofttek.com", name="Digest Learner")
    headers = {"Authorization": f"Bearer {admin['token']}"}
    granted = await client.post("/v1/admin/mentors", headers=headers, json={"email": "digest-mentor@p2psofttek.com"})
    assert granted.status_code == 200, granted.text
    assigned = await client.post(
        "/v1/admin/assignments",
        headers=headers,
        json={"mentor_email": "digest-mentor@p2psofttek.com", "learner_email": "digest-learner@p2psofttek.com"},
    )
    assert assigned.status_code == 201, assigned.text
    admin_view = await client.get("/v1/admin/digest", headers=headers)
    assert admin_view.status_code == 200, admin_view.text
    assert "Digest Learner" in admin_view.json()["text"]
    mailed = await client.post("/v1/admin/digest/email", headers=headers)
    assert mailed.json()["sent"] is False
    assert mailed.json()["reason"] == "SMTP is not configured"
    assert "Digest Learner" in mailed.json()["body"]
    mentor_view = await client.get("/v1/mentor/digest", headers={"Authorization": f"Bearer {mentor['token']}"})
    assert mentor_view.status_code == 200, mentor_view.text
    assert "digest-learner@p2psofttek.com" in mentor_view.json()["text"]
    hidden = await client.get("/v1/mentor/digest", headers={"Authorization": f"Bearer {learner['token']}"})
    assert hidden.status_code == 403
    sent = []

    def capture(_settings, message):
        sent.append(message["To"])

    result = deliver_digest(Settings(smtp_host="smtp.example"), to="lead@p2psofttek.com", body="Weekly progress", sender=capture)
    assert result["sent"] is True
    assert sent == ["lead@p2psofttek.com"]
