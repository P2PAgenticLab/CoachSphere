from email.message import EmailMessage

from app.config import Settings, get_settings
from app.reminders import deliver_reminder, reminder_message, reminders_enabled
from tests.conftest import signup


def test_reminders_are_off_until_smtp_is_set():
    settings = Settings(smtp_host="")
    assert reminders_enabled(settings) is False
    subject, body = reminder_message("Koteswar", "4-week Pega BSA")
    result = deliver_reminder(settings, to="koteswar@p2psofttek.com", display_name="Koteswar", plan_title="4-week Pega BSA")
    assert result["sent"] is False
    assert result["reason"] == "SMTP is not configured"
    assert subject == "CoachSphere daily reminder"
    assert "Koteswar" in body
    assert "4-week Pega BSA" in body


def test_configured_smtp_uses_the_sender_and_does_not_open_a_socket():
    settings = Settings(smtp_host="smtp.example", smtp_port=2525, smtp_from="coach@p2psofttek.com")
    sent: list[EmailMessage] = []

    def capture(_settings: Settings, message: EmailMessage) -> None:
        sent.append(message)

    result = deliver_reminder(
        settings,
        to="ada@p2psofttek.com",
        display_name="Ada",
        plan_title=None,
        sender=capture,
    )
    assert result["sent"] is True
    assert sent[0]["To"] == "ada@p2psofttek.com"
    assert "Open a lesson" in sent[0].get_content()


async def test_reminder_route_stays_quiet_without_smtp(client, monkeypatch):
    monkeypatch.delenv("SMTP_HOST", raising=False)
    get_settings.cache_clear()
    created = await signup(client, "reminder@p2psofttek.com", name="Koteswar")
    response = await client.post("/v1/me/reminder", headers={"Authorization": f"Bearer {created['token']}"})
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["sent"] is False
    assert body["reason"] == "SMTP is not configured"
    assert "Koteswar" in body["body"]
