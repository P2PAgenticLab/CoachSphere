from collections import defaultdict
from datetime import date, timedelta


def build_dashboard(
    *,
    display_name: str,
    plan: dict | None,
    quizzes: list[dict],
    sessions: list[dict],
    certificate: dict | None,
    today: date,
    feedback: list[dict] | None = None,
) -> dict:
    ordered = sorted(quizzes, key=lambda item: (item["taken_on"], item.get("created_at") or ""))
    trend = [
        {"date": item["taken_on"], "score": item["score"], "topic": item["topic"], "dayLabel": item["day_label"]}
        for item in ordered
    ]
    by_topic: dict[str, list[float]] = defaultdict(list)
    for item in ordered:
        by_topic[item["topic"]].append(item["score"])
    topics = []
    for topic, scores in sorted(by_topic.items()):
        average = sum(scores) / len(scores)
        topics.append(
            {
                "topic": topic,
                "average": round(average, 2),
                "band": "strong" if average >= 0.8 else "weak" if average < 0.7 else "steady",
            }
        )
    days = list((plan or {}).get("days") or [])
    learning_days = [day for day in days if day.get("kind") != "review"]
    done = [day for day in learning_days if day.get("completed")]
    percent = round(len(done) / len(learning_days), 2) if learning_days else 0
    upcoming = [day for day in learning_days if not day.get("completed")][:3]
    today_match = next((day for day in learning_days if day.get("date") == today.isoformat() and not day.get("completed")), None)
    current_day = today_match or (upcoming[0] if upcoming else None)
    checkpoints = [day for day in days if day.get("kind") == "checkpoint"]
    final_day = next((day for day in days if day.get("kind") == "final"), None)
    minutes = sum(int(item["minutes"]) for item in sessions)
    return {
        "learner": display_name,
        "planTitle": (plan or {}).get("title"),
        "today": current_day,
        "trend": trend,
        "streak": _streak([item["taken_on"] for item in ordered], today),
        "percentComplete": percent,
        "topics": topics,
        "strongTopics": [item["topic"] for item in topics if item["band"] == "strong"],
        "weakTopics": [item["topic"] for item in topics if item["band"] == "weak"],
        "hoursSpent": round(minutes / 60, 2),
        "upcoming": upcoming,
        "checkpoints": [
            {"title": day.get("title"), "completed": bool(day.get("completed"))} for day in checkpoints
        ],
        "finalStatus": None
        if final_day is None
        else {"title": final_day.get("title"), "completed": bool(final_day.get("completed"))},
        "certificate": certificate,
        "mentorFeedback": feedback or [],
    }


def _streak(taken_on: list[str], today: date) -> int:
    days = set()
    for value in taken_on:
        days.add(date.fromisoformat(value) if isinstance(value, str) else value)
    cursor = today if today in days else today - timedelta(days=1)
    if cursor not in days:
        return 0
    count = 0
    while cursor in days:
        count += 1
        cursor -= timedelta(days=1)
    return count
