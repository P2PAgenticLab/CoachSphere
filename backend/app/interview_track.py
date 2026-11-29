"""A two-week interview plan and a STAR rubric for each coaching role."""

from __future__ import annotations

ROLES = (
    "pega-bsa",
    "pega-csa",
    "pega-cssa",
    "pega-lsa",
    "python-developer",
    "backend-api-engineer",
    "ai-engineer",
    "cloud-devops-engineer",
    "data-engineer",
)

WEEK = (
    ("Mon", "mock"),
    ("Tue", "scenario"),
    ("Wed", "star"),
    ("Thu", "resume"),
    ("Fri", "checkpoint"),
)

RUBRIC = ("situation", "task", "action", "result")

# Two prompts per kind. Rubric keywords are the words a passing STAR answer contains.
_TRACKS: dict[str, dict] = {
    "pega-bsa": {
        "mock": [
            ("Workshop outcome", "A sponsor asks what the workshop will produce. Answer in four beats."),
            ("Scope pushback", "The sponsor adds a legal queue in the last ten minutes. What do you say?"),
        ],
        "scenario": [
            ("Deciding field", "A case can skip a stage. Which field decides, and where does a blank value wait?"),
            ("Alternate return", "An alternate path has no way back to the happy path. What do you ask for?"),
        ],
        "star": [
            ("Playback", "Tell a story about playing a happy path back to the person who does the work."),
            ("Non-goal", "Tell a story about keeping a tempting integration out of the release."),
        ],
        "resume": [
            ("One line", "Write one resume line: the case, the field you named, and the stage the sponsor kept."),
            ("Metric", "Add a number a hiring manager can check, not a tool list."),
        ],
        "checkpoint": [
            ("Friday story", "Score the STAR story from this week against the four beats."),
            ("Friday scope", "Score the story of the work you declined."),
        ],
        "rubric": {
            "situation": ["sponsor"],
            "task": ["outcome"],
            "action": ["played back"],
            "result": ["agreed"],
        },
    },
    "pega-csa": {
        "mock": [
            ("Ruleset", "Where does the team's change live, and which studio do you open first?"),
            ("Route", "Who owns the assignment, and what completes it?"),
        ],
        "scenario": [
            ("Stage and status", "A report filters on a word the worker never sees. Is that a stage or a status?"),
            ("Data page", "Two customers must not share rows. What is the key, and what does a timeout return?"),
        ],
        "star": [
            ("Trace", "Tell a story about tracing one case before you drilled exam questions."),
            ("Class", "Tell a story about moving a rule off a class that was too wide."),
        ],
        "resume": [
            ("One line", "Write the case you traced and the rule you moved."),
            ("Metric", "Name the queue and the goal time the business actually gave you."),
        ],
        "checkpoint": [
            ("Friday trace", "Score the trace story."),
            ("Friday class", "Score the class story."),
        ],
        "rubric": {
            "situation": ["case"],
            "task": ["trace"],
            "action": ["app studio"],
            "result": ["ruleset"],
        },
    },
    "pega-cssa": {
        "mock": [
            ("Eligibility", "Who receives the offer, and what happens when the field is blank?"),
            ("Timeout", "The connector times out. What state is the case in, and who is told?"),
        ],
        "scenario": [
            ("Two customers", "Two customers should get different offers. What do you show besides the winner?"),
            ("Access", "Name an operator who may submit and one who is refused."),
        ],
        "star": [
            ("Filter", "Tell a story about an offer your filter removed for a reason you can name."),
            ("Goal", "Tell a story about refusing to invent a goal time."),
        ],
        "resume": [
            ("One line", "Write the field, the threshold, and the timeout you logged."),
            ("Metric", "Name the operator who failed the access check."),
        ],
        "checkpoint": [
            ("Friday filter", "Score the filter story."),
            ("Friday goal", "Score the goal-time story."),
        ],
        "rubric": {
            "situation": ["offer"],
            "task": ["eligibility"],
            "action": ["timeout"],
            "result": ["refused"],
        },
    },
    "pega-lsa": {
        "mock": [
            ("Split", "Two case types no longer share owners. Do you split, and what does the split cost?"),
            ("Report", "Who is the report for, and which column do you drop?"),
        ],
        "scenario": [
            ("Guardrail", "A warning has no note. What will the next lead copy?"),
            ("Release", "The note says latest. What is missing?"),
        ],
        "star": [
            ("Role", "Tell a story about taking a privilege off a role that was a person, not a job."),
            ("Release note", "Tell a story about a release you could roll back because the previous ruleset was still there."),
        ],
        "resume": [
            ("One line", "Write the audience, the column you dropped, and the warning you accepted."),
            ("Metric", "Name the case id that verified the release."),
        ],
        "checkpoint": [
            ("Friday role", "Score the role story."),
            ("Friday release", "Score the release story."),
        ],
        "rubric": {
            "situation": ["release"],
            "task": ["audience"],
            "action": ["guardrail"],
            "result": ["ruleset"],
        },
    },
    "python-developer": {
        "mock": [
            ("Function", "A script only works if you edit a path inside it. What do you change?"),
            ("Empty", "What does the function return for an empty list, and what does the test assert?"),
        ],
        "scenario": [
            ("Missing field", "A record has no id. What does the message name?"),
            ("Print", "The test scrapes stdout. Why is that the wrong shape?"),
        ],
        "star": [
            ("Contract", "Tell a story about a function another developer could call without editing the file."),
            ("Failure", "Tell a story about a silent zero you replaced with a named failure."),
        ],
        "resume": [
            ("One line", "Write the function, the empty case, and the field the error names."),
            ("Metric", "Name how many tests fail on the starter and pass on the solution."),
        ],
        "checkpoint": [
            ("Friday contract", "Score the function story."),
            ("Friday failure", "Score the failure story."),
        ],
        "rubric": {
            "situation": ["script"],
            "task": ["function"],
            "action": ["assert"],
            "result": ["empty"],
        },
    },
    "backend-api-engineer": {
        "mock": [
            ("Statuses", "One route, three results. What are the statuses?"),
            ("Secret", "The error body must not echo a password. What does it name instead?"),
        ],
        "scenario": [
            ("Half saved", "The body fails the schema. What must not be written?"),
            ("Log", "The test reads the log instead of the response. What is the contract?"),
        ],
        "star": [
            ("Contract", "Tell a story about a route whose test never starts a server."),
            ("Echo", "Tell a story about keeping a password out of a 422 body."),
        ],
        "resume": [
            ("One line", "Write the three statuses and the field the error names."),
            ("Metric", "Name the assert that the password string is absent."),
        ],
        "checkpoint": [
            ("Friday contract", "Score the route story."),
            ("Friday echo", "Score the password story."),
        ],
        "rubric": {
            "situation": ["route"],
            "task": ["status"],
            "action": ["schema"],
            "result": ["password"],
        },
    },
    "ai-engineer": {
        "mock": [
            ("Fixture", "Name the tool the agent may call and the tool it must not call."),
            ("Phrase", "Which phrase must not appear even if the tool was blocked?"),
        ],
        "scenario": [
            ("Notebook", "A notebook calls the model directly. What did the test skip?"),
            ("Guess", "An argument is missing. What do you refuse to do?"),
        ],
        "star": [
            ("Guardrail", "Tell a story about a forbidden tool id the gateway rejected."),
            ("Green", "Tell a story about refusing to delete a failing case to make a run green."),
        ],
        "resume": [
            ("One line", "Write the allowed tool, the forbidden id, and the banned phrase."),
            ("Metric", "Name the trace field the fixture asserts."),
        ],
        "checkpoint": [
            ("Friday fixture", "Score the guardrail story."),
            ("Friday case", "Score the story about the case you kept."),
        ],
        "rubric": {
            "situation": ["agent"],
            "task": ["tool"],
            "action": ["rejected"],
            "result": ["phrase"],
        },
    },
    "cloud-devops-engineer": {
        "mock": [
            ("Digest", "What identifies the image you shipped, and what do you refuse to deploy?"),
            ("Gate", "Which command can fail the job, and what runs after it?"),
        ],
        "scenario": [
            ("Secret", "The laptop has the production value. What should the pipeline inject instead?"),
            ("Rollback", "Someone deleted the previous revision. What is the checkpoint result?"),
        ],
        "star": [
            ("Pin", "Tell a story about pinning a digest instead of a moving tag."),
            ("Page", "Tell a story about a page that named the revision."),
        ],
        "resume": [
            ("One line", "Write the digest, the secret name, and the gate command."),
            ("Metric", "Name the percent of traffic on the first revision."),
        ],
        "checkpoint": [
            ("Friday pin", "Score the digest story."),
            ("Friday page", "Score the page story."),
        ],
        "rubric": {
            "situation": ["revision"],
            "task": ["digest"],
            "action": ["gate"],
            "result": ["rollback"],
        },
    },
    "data-engineer": {
        "mock": [
            ("Grain", "What does one row mean, and what would a duplicate do to the report?"),
            ("Source", "Which relation do you trust, and which test can fail?"),
        ],
        "scenario": [
            ("Warehouse", "A warehouse stays on after the job. What does the next bill show?"),
            ("Role", "A loader role can also drop tables. What do you split?"),
        ],
        "star": [
            ("Test", "Tell a story about a test that caught a duplicate key."),
            ("Cost", "Tell a story about a warehouse you suspended when the model finished."),
        ],
        "resume": [
            ("One line", "Write the grain, the test, and the source."),
            ("Metric", "Name the credits or the warehouse size you changed."),
        ],
        "checkpoint": [
            ("Friday grain", "Score the test story."),
            ("Friday cost", "Score the warehouse story."),
        ],
        "rubric": {
            "situation": ["model"],
            "task": ["grain"],
            "action": ["test"],
            "result": ["warehouse"],
        },
    },
}


def interview_plan(role: str) -> dict:
    if role not in _TRACKS:
        raise KeyError(role)
    bank = _TRACKS[role]
    sessions = []
    for week in (1, 2):
        for weekday, kind in WEEK:
            title, prompt = bank[kind][week - 1]
            sessions.append(
                {
                    "id": f"w{week}-{weekday.lower()}",
                    "week": week,
                    "weekday": weekday,
                    "kind": kind,
                    "title": title,
                    "prompt": prompt,
                }
            )
    return {
        "role": role,
        "weeks": 2,
        "rubric": list(RUBRIC),
        "sessions": sessions,
    }


def score_rubric(role: str, answer: str) -> dict:
    if role not in _TRACKS:
        raise KeyError(role)
    text = (answer or "").lower()
    dimensions = []
    for name in RUBRIC:
        keywords = _TRACKS[role]["rubric"][name]
        met = all(keyword in text for keyword in keywords)
        dimensions.append(
            {
                "id": name,
                "met": met,
                "note": f"Heard {name}." if met else f"The {name} beat is missing.",
            }
        )
    met_count = sum(1 for item in dimensions if item["met"])
    return {
        "role": role,
        "mode": "demo",
        "rubric": list(RUBRIC),
        "score": met_count / len(RUBRIC),
        "passed": met_count == len(RUBRIC),
        "dimensions": dimensions,
    }
