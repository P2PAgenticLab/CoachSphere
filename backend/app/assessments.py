"""Timed candidate assessments, one per interview role.

The practice interview in app.interview is untimed and stores nothing. An
assessment is the graded version of the same banks: ten questions, a server
side deadline, and a stored verdict. Short answers reuse the interview bank
prompts and score by that bank's keyword rule (see score_answers). Multiple
choice questions are new here and score exactly.

Definitions are data in this module. No new service, no model call, $0 cost.
The answer keys live only in this file and never leave the server: the
routers serve public_questions(), which strips them.
"""

from app.interview import _BANKS

TIME_LIMIT_MINUTES = 45
PASS_PERCENT = 70


def _mcq(question_id: str, prompt: str, correct: str, distractors: list[str], explanation: str) -> dict:
    # The keyed choice sits in a slot picked from the question id, so the
    # correct answer is not always "a" down the page.
    slot = sum(ord(char) for char in question_id) % (len(distractors) + 1)
    texts = list(distractors)
    texts.insert(slot, correct)
    choices = [{"id": chr(ord("a") + index), "text": text} for index, text in enumerate(texts)]
    return {
        "id": question_id,
        "type": "multiple_choice",
        "prompt": prompt,
        "choices": choices,
        "correctChoiceId": chr(ord("a") + slot),
        "explanation": explanation,
    }


def _short_answers(role: str) -> list[dict]:
    return [
        {
            "id": item["id"],
            "type": "short_answer",
            "prompt": item["prompt"],
            "keywords": list(item["keywords"]),
            "explanation": item["strong"],
        }
        for item in _BANKS[role]
    ]


_PEGA_BSA_MCQS = [
    _mcq(
        "stage",
        "What is a stage in a case life cycle?",
        "A business phase in the case life cycle",
        ["A database index", "An operator's access role", "A REST header"],
        "Stages are the phases people recognize. Processes and steps sit inside them.",
    ),
    _mcq(
        "child-case",
        "When is a child case the better shape?",
        "When a separate team must finish their own work item before the parent can resolve",
        [
            "When you need a single yes or no from the same operator",
            "When you want a shorter rule name",
            "When the case has no assignments",
        ],
        "A child case has its own life and resolution. A single approval in the same flow is a step.",
    ),
    _mcq(
        "story-ready",
        "A user story is ready for the team to build when it names",
        "who does the work, the outcome they need, and how the team will know it is done",
        ["the screen layout and the button labels", "the ruleset and the class name", "the release date and the project code"],
        "A story names a person, an outcome, and an acceptance check. Layout and rule names come later.",
    ),
    _mcq(
        "app-studio",
        "What does a business architect shape in App Studio?",
        "The case life cycle, the data, and the views, with the business in the room",
        ["The Java behind an activity", "The server JVM flags", "The database tablespace"],
        "App Studio is where the case picture stays visible to the people who own the policy.",
    ),
    _mcq(
        "service-level",
        "A service level on an assignment measures",
        "how long the work may wait before it passes the goal and then the deadline",
        ["how many operators are signed in", "the size of the attachment store", "the number of rules in the ruleset"],
        "The goal is the aim. The deadline is the breach. Both are times on the assignment.",
    ),
    _mcq(
        "persona",
        "A persona on a case describes",
        "the kind of person who does the work, and what that person can see and do",
        ["the server the case runs on", "the color scheme of the portal", "the order of the rules in a ruleset"],
        "Personas tie a channel and an access role to the work a person actually does.",
    ),
    _mcq(
        "alternate-stage",
        "An alternate stage is used when",
        "the case leaves the normal path, for example a rejection or an exception",
        ["every case must start there", "the happy path needs a second name", "the case has too many fields"],
        "Alternate stages hold the exceptions. The primary stages stay the happy path a sponsor can read.",
    ),
]

_PEGA_CSA_MCQS = [
    _mcq(
        "save-change",
        "Where does a system architect save the team's change?",
        "In the team's ruleset, on a branch while the work is in progress",
        ["Directly in the production database", "In the portal's CSS file", "In the operator record"],
        "Changes live in rulesets. A branch keeps in-progress work apart until it is merged.",
    ),
    _mcq(
        "first-studio",
        "Which studio do you open first for a new case type?",
        "App Studio, to shape the case before any rule form",
        ["Dev Studio, to write the activity first", "Admin Studio, to tune the JVM", "Prediction Studio, to train a model"],
        "Start in App Studio so the case shape stays visible. Dev Studio is for the rule itself.",
    ),
    _mcq(
        "circumstance",
        "Circumstancing a rule means",
        "one base rule with variants the system picks by property values at runtime",
        ["deleting the old rule versions", "copying the rule once per operator", "locking the ruleset for a release"],
        "The base rule holds the common case. Circumstanced variants differ by circumstance, not by copy.",
    ),
    _mcq(
        "declare-expression",
        "A declare expression recalculates its target property",
        "when a property it depends on changes",
        ["only when an operator presses refresh", "once at the end of the case", "when the ruleset is checked in"],
        "The dependency is the trigger. Change a source property and the target follows.",
    ),
    _mcq(
        "access-role",
        "An access role controls",
        "what an operator can see and do in the application",
        ["the order cases are created", "the size of the database", "which JVM the node runs"],
        "Roles and privileges gate the portals, the actions, and the data an operator reaches.",
    ),
    _mcq(
        "report-definition",
        "A report definition is used to",
        "fetch and shape case data for a report without hand-written SQL",
        ["compile the application", "restart a queue processor", "sign a user in"],
        "The report definition is the query and the shape. Charts and lists read from it.",
    ),
    _mcq(
        "clipboard",
        "The clipboard shows",
        "the pages and properties held for the current requestor's work",
        ["every file on the server disk", "the source code of the platform", "the passwords of signed-in operators"],
        "The clipboard is the in-memory picture of the work: pages, properties, and their values.",
    ),
]

_PYTHON_BACKEND_MCQS = [
    _mcq(
        "route-return",
        "In FastAPI, a route function returns",
        "data that FastAPI serializes into the response",
        ["a printed line the client parses", "the database connection itself", "an HTML file it must name"],
        "Return the data. The framework turns it into the response body.",
    ),
    _mcq(
        "useful-test",
        "A useful unit test asserts",
        "the expected result for a given input",
        ["that the function ran at least once", "that nothing printed to the console", "that the file imports cleanly"],
        "An input and an expected result. A test that only checks that nothing raised is weak.",
    ),
    _mcq(
        "missing-value",
        "A score that was never recorded should be stored as",
        "a null, because missing is not zero",
        ["zero, so the average is easy", "an empty string in a number field", "the previous learner's score"],
        "Zero is a real score. A missing score is not, and storing it as zero bends every average.",
    ),
    _mcq(
        "status-404",
        "An HTTP 404 response means",
        "the resource the client asked for was not found",
        ["the server crashed", "the request was never sent", "the client must pay first"],
        "404 is a missing resource. A crash is a 500, and the two need different fixes.",
    ),
    _mcq(
        "migration",
        "A database migration is",
        "a versioned change to the schema, applied in order",
        ["a copy of the production database", "a nightly backup job", "a renamed table in a report"],
        "Migrations are the schema's history. Each one is numbered and runs once, in order.",
    ),
    _mcq(
        "return-keyword",
        "The return keyword inside a function",
        "ends the function and hands the value to the caller",
        ["prints the value to the log", "restarts the function with new inputs", "saves the value to the database"],
        "Return is the hand-off. Print is a side effect the caller cannot use.",
    ),
    _mcq(
        "index",
        "An index on a database column helps",
        "lookups on that column run faster, at some write cost",
        ["every query on every table", "the column store longer text", "the database skip its backups"],
        "An index trades write cost and space for read speed on the indexed column.",
    ),
]

_TITLES = {
    "pega-bsa": "Pega Business Architect candidate assessment",
    "pega-csa": "Pega System Architect candidate assessment",
    "python-backend": "Python Backend candidate assessment",
    "behavioral": "Behavioral candidate assessment",
}

_MCQS = {
    "pega-bsa": _PEGA_BSA_MCQS,
    "pega-csa": _PEGA_CSA_MCQS,
    "python-backend": _PYTHON_BACKEND_MCQS,
    "behavioral": [],
}


def _build() -> list[dict]:
    built = []
    for role, title in _TITLES.items():
        questions = _MCQS[role] + _short_answers(role)
        built.append(
            {
                "id": f"{role}-assessment",
                "role": role,
                "title": title,
                "timeLimitMinutes": TIME_LIMIT_MINUTES,
                "passPercent": PASS_PERCENT,
                "questions": questions,
            }
        )
    return built


ASSESSMENTS = _build()
_BY_ID = {item["id"]: item for item in ASSESSMENTS}


def list_assessments() -> list[dict]:
    return ASSESSMENTS


def get_assessment(assessment_id: str) -> dict | None:
    return _BY_ID.get(assessment_id)


def public_questions(assessment: dict) -> list[dict]:
    """Questions with the keys stripped: no correctChoiceId, no keywords."""
    public = []
    for question in assessment["questions"]:
        item = {"id": question["id"], "type": question["type"], "prompt": question["prompt"]}
        if question["type"] == "multiple_choice":
            item["choices"] = [{"id": choice["id"], "text": choice["text"]} for choice in question["choices"]]
        public.append(item)
    return public


def score_answers(assessment: dict, answers: dict[str, str]) -> dict:
    """Score an answer set. Every question is worth the same share.

    Multiple choice scores exactly: full marks for the keyed choice, zero
    otherwise. A short answer scores by the interview bank's keyword rule:
    the share of the question's keywords that appear in the answer (matched
    case-insensitively, as a substring) — all of them is full marks, some is
    that fraction, none is zero.
    """
    results = []
    earned = 0.0
    for question in assessment["questions"]:
        answer = answers.get(question["id"]) or ""
        if question["type"] == "multiple_choice":
            score = 1.0 if answer.strip() == question["correctChoiceId"] else 0.0
        else:
            text = answer.lower()
            keywords = question["keywords"]
            hits = sum(1 for keyword in keywords if keyword in text)
            score = hits / len(keywords) if keywords else 0.0
        earned += score
        results.append(
            {
                "id": question["id"],
                "type": question["type"],
                "score": round(score, 3),
                "correct": score == 1.0,
                "explanation": question["explanation"],
            }
        )
    total = len(assessment["questions"])
    return {"scorePercent": round(100.0 * earned / total, 1) if total else 0.0, "results": results}
