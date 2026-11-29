"""A small iCalendar file for sprint days. No external calendar service."""

from datetime import date, datetime, timedelta, timezone


def render_ics(title: str, days: list[dict]) -> str:
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//P2P Softtek//CoachSphere//EN",
        "CALSCALE:GREGORIAN",
    ]
    for index, day in enumerate(days):
        raw = str(day.get("date") or "")
        try:
            start = date.fromisoformat(raw)
        except ValueError:
            continue
        end = start + timedelta(days=1)
        stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
        summary = _escape(str(day.get("title") or "Study"))
        lines.extend(
            [
                "BEGIN:VEVENT",
                f"UID:coachsphere-{index}-{start.isoformat()}@p2psofttek.com",
                f"DTSTAMP:{stamp}",
                f"DTSTART;VALUE=DATE:{start.strftime('%Y%m%d')}",
                f"DTEND;VALUE=DATE:{end.strftime('%Y%m%d')}",
                f"SUMMARY:{summary}",
                "END:VEVENT",
            ]
        )
    lines.append("END:VCALENDAR")
    return "\r\n".join(lines) + "\r\n"


def render_session_ics(sessions: list[dict]) -> str:
    days = [{"date": item.get("startsOn"), "title": item.get("title")} for item in sessions]
    text = render_ics("CoachSphere live session", days)
    return text.replace("UID:coachsphere-", "UID:coachsphere-session-")


def _escape(value: str) -> str:
    return value.replace("\\", "\\\\").replace("\n", " ").replace(",", "\\,").replace(";", "\\;")
