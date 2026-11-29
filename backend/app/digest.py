def render_digest(title: str, rows: list[dict]) -> str:
    lines = [title]
    if not rows:
        lines.append("No learners in this view.")
        return "\n".join(lines)
    for row in rows:
        percent = int(round(float(row.get("percentComplete") or 0) * 100))
        lines.append(
            f"{row.get('displayName')} <{row.get('email')}> {percent} percent complete, streak {row.get('streak')}"
        )
    return "\n".join(lines)
