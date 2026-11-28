ROLES = ("pega-bsa", "pega-csa", "python-backend")

_BANKS = {
    "pega-bsa": [
        {
            "id": "outcome",
            "prompt": "A sponsor asks what your workshop will produce. What do you leave the room with?",
            "keywords": ["outcome", "stage"],
            "strong": "Name the outcome and the stages the sponsor can correct.",
            "weak": "A screen list is not the workshop result. Say the outcome and the stages.",
        },
        {
            "id": "story",
            "prompt": "Write the shape of one user story from that workshop.",
            "keywords": ["as the", "so that"],
            "strong": "The story names who does the work and why.",
            "weak": "Use a person and a reason, not a feature name alone.",
        },
        {
            "id": "playback",
            "prompt": "How do you check a direct capture before you add detail?",
            "keywords": ["happy path", "worker"],
            "strong": "Play the happy path back with the person who does the work.",
            "weak": "Do not leave the room on memory. Play the happy path back with the worker.",
        },
    ],
    "pega-csa": [
        {
            "id": "ruleset",
            "prompt": "Where do you save the team's change, and which studio do you open first?",
            "keywords": ["ruleset", "app studio"],
            "strong": "Your ruleset, and App Studio before a rule form.",
            "weak": "Name the team's ruleset and start in App Studio.",
        },
        {
            "id": "status",
            "prompt": "How is a stage different from a status?",
            "keywords": ["stage", "status"],
            "strong": "The stage is the phase. The status is the label reports filter on.",
            "weak": "Do not use those two words as synonyms.",
        },
        {
            "id": "trace",
            "prompt": "What do you do before you drill exam questions?",
            "keywords": ["case", "trace"],
            "strong": "Build a small case and trace it.",
            "weak": "Question numbers are not the study. Trace a case.",
        },
    ],
    "python-backend": [
        {
            "id": "function",
            "prompt": "A service needs a count of passing scores. What should the function return?",
            "keywords": ["return", "count"],
            "strong": "Return the count. The caller can print it.",
            "weak": "Print is not the function's result. Return the count.",
        },
        {
            "id": "missing",
            "prompt": "A score is missing. How is that different from zero?",
            "keywords": ["missing", "zero"],
            "strong": "Missing is not zero. Do not add it as a number.",
            "weak": "Zero is a real score. A missing score is not.",
        },
        {
            "id": "test",
            "prompt": "What does a useful test assert for that function?",
            "keywords": ["assert", "result"],
            "strong": "Give an input and assert the expected result.",
            "weak": "A test that only checks that nothing raised is weak.",
        },
    ],
}


def interview_prompts(role: str) -> list[dict]:
    if role not in _BANKS:
        raise KeyError(role)
    return [{"id": item["id"], "prompt": item["prompt"]} for item in _BANKS[role]]


def score_interview(role: str, answers: dict[str, str]) -> dict:
    if role not in _BANKS:
        raise KeyError(role)
    results = []
    for item in _BANKS[role]:
        text = (answers.get(item["id"]) or "").lower()
        hits = [keyword for keyword in item["keywords"] if keyword in text]
        correct = len(hits) == len(item["keywords"])
        results.append(
            {
                "id": item["id"],
                "correct": correct,
                "feedback": item["strong"] if correct else item["weak"],
            }
        )
    correct_count = sum(1 for item in results if item["correct"])
    total = len(results)
    return {
        "role": role,
        "mode": "demo",
        "correct": correct_count,
        "total": total,
        "passed": correct_count == total,
        "results": results,
    }
