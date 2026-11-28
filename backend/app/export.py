import csv
import io


def learners_to_csv(rows: list[dict]) -> str:
    fieldnames = ["email", "displayName", "percentComplete", "streak", "hoursSpent", "certificate"]
    buffer = io.StringIO()
    writer = csv.DictWriter(buffer, fieldnames=fieldnames, extrasaction="ignore")
    writer.writeheader()
    for row in rows:
        writer.writerow({**row, "certificate": row.get("certificate") or ""})
    return buffer.getvalue()
