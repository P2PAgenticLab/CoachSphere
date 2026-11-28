ROLES = ("pega-bsa", "pega-csa", "python-backend", "behavioral")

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
    "behavioral": [
        {"id": "stakeholder", "prompt": "Tell me about a disagreement with a stakeholder.", "keywords": ["stakeholder", "shared outcome"], "strong": "Name the stakeholder and the shared outcome you agreed.", "weak": "Name the stakeholder and the shared outcome, not only who won."},
        {"id": "deadline", "prompt": "Tell me about a deadline you could not keep.", "keywords": ["missed deadline", "tradeoff"], "strong": "Say what missed the deadline and the tradeoff you offered.", "weak": "A missed deadline needs a tradeoff, not only an apology."},
        {"id": "feedback", "prompt": "Tell me about feedback that changed your work.", "keywords": ["the feedback", "i changed"], "strong": "Quote the feedback and what you changed.", "weak": "Say the feedback and what you changed."},
        {"id": "conflict", "prompt": "Tell me about a conflict on the team.", "keywords": ["the conflict", "i listened"], "strong": "Name the conflict and how you listened before you answered.", "weak": "Name the conflict and that you listened."},
        {"id": "failure", "prompt": "Tell me about a time you failed.", "keywords": ["i failed", "i learned"], "strong": "Say what you failed at and what you learned.", "weak": "A failure answer includes what you learned."},
        {"id": "priority", "prompt": "Tell me about competing priorities.", "keywords": ["the priority", "the impact"], "strong": "Say which priority you picked and the impact of waiting.", "weak": "Name the priority and the impact."},
        {"id": "unclear", "prompt": "Tell me about an unclear requirement.", "keywords": ["i asked", "the assumption"], "strong": "Say what you asked and which assumption you checked.", "weak": "Say what you asked and the assumption you did not leave hidden."},
        {"id": "teammate", "prompt": "Tell me about helping a teammate who was stuck.", "keywords": ["the teammate", "unblock"], "strong": "Name the teammate's blocker and how you helped them unblock.", "weak": "Name the teammate and how you helped them unblock."},
        {"id": "scope", "prompt": "Tell me about work you declined.", "keywords": ["out of scope", "i declined"], "strong": "Say what was out of scope and that you declined it.", "weak": "Say it was out of scope and that you declined it."},
        {"id": "domain", "prompt": "Tell me about learning a domain you did not know.", "keywords": ["i learned", "a concrete example"], "strong": "Say what you learned and give a concrete example.", "weak": "Say what you learned and give a concrete example, not a slogan."},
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
