import smtplib
from email.message import EmailMessage

from app.config import Settings


def reminders_enabled(settings: Settings) -> bool:
    return bool(settings.smtp_host.strip())


def reminder_message(display_name: str, plan_title: str | None) -> tuple[str, str]:
    name = display_name.strip() or "there"
    step = plan_title.strip() if plan_title else "Open a lesson and take the next quiz."
    subject = "CoachSphere daily reminder"
    body = f"{name}, your next step is {step}."
    return subject, body


def deliver_reminder(
    settings: Settings,
    *,
    to: str,
    display_name: str,
    plan_title: str | None,
    sender=None,
) -> dict:
    subject, body = reminder_message(display_name, plan_title)
    if not reminders_enabled(settings):
        return {"sent": False, "reason": "SMTP is not configured", "subject": subject, "body": body}
    message = EmailMessage()
    message["From"] = settings.smtp_from or settings.smtp_username or "coachsphere@localhost"
    message["To"] = to
    message["Subject"] = subject
    message.set_content(body)
    send = sender or _smtp_send
    send(settings, message)
    return {"sent": True, "reason": None, "subject": subject, "body": body}


def deliver_digest(settings: Settings, *, to: str, body: str, sender=None) -> dict:
    subject = "CoachSphere weekly progress"
    if not reminders_enabled(settings):
        return {"sent": False, "reason": "SMTP is not configured", "subject": subject, "body": body}
    message = EmailMessage()
    message["From"] = settings.smtp_from or settings.smtp_username or "coachsphere@localhost"
    message["To"] = to
    message["Subject"] = subject
    message.set_content(body)
    send = sender or _smtp_send
    send(settings, message)
    return {"sent": True, "reason": None, "subject": subject, "body": body}


def _smtp_send(settings: Settings, message: EmailMessage) -> None:
    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=10) as client:
        if settings.smtp_username:
            client.starttls()
            client.login(settings.smtp_username, settings.smtp_password)
        client.send_message(message)
