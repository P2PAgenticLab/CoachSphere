"""Capstone briefs and a demo rubric. A configured model can add criterion hits."""

from __future__ import annotations

CAPSTONES = {
    "python": {
        "title": "Python service capstone",
        "brief": "Describe a small Python function your service will ship. Name what it returns, the test that asserts the result, and how an empty or missing input is handled.",
        "criteria": [
            ("return", "The write-up shows a value returned to the caller.", ["return"]),
            ("test", "A test asserts the result.", ["assert"]),
            ("edge", "An empty or missing input is handled.", ["empty", "missing"]),
            ("name", "The function has a name a teammate can call.", ["def"]),
        ],
    },
    "pega-bsa": {
        "title": "Pega BSA capstone",
        "brief": "Write the outcome of a workshop, the stages a sponsor can correct, and one user story with who and why.",
        "criteria": [
            ("outcome", "The workshop names an outcome.", ["outcome"]),
            ("stages", "The stages are something the sponsor can correct.", ["stage"]),
            ("story", "The story names who does the work.", ["as the"]),
            ("why", "The story says why.", ["so that"]),
        ],
    },
    "pega-csa": {
        "title": "Pega CSA capstone",
        "brief": "Describe one case you would build: the ruleset, App Studio first, and how you would trace it.",
        "criteria": [
            ("ruleset", "The change is saved in a ruleset.", ["ruleset"]),
            ("studio", "App Studio comes before a rule form.", ["app studio"]),
            ("stage", "A stage is distinguished from a status.", ["stage", "status"]),
            ("trace", "The case can be traced.", ["trace"]),
        ],
    },
    "agentic-ai": {
        "title": "Agentic AI capstone",
        "brief": "Describe a model call with a checkable shape, one tool, and an evaluation that includes a refusal.",
        "criteria": [
            ("shape", "The answer has a shape you can check.", ["json", "shape"]),
            ("tool", "A tool is named and limited.", ["tool"]),
            ("refusal", "The evaluation includes a refusal.", ["refus"]),
            ("eval", "You say how you will tell a bad answer from a good one.", ["eval"]),
        ],
    },
    "cloud-devops": {
        "title": "Cloud and DevOps capstone",
        "brief": "Describe an image you can name, a check that blocks a bad merge, and where the secret lives instead of in the image.",
        "criteria": [
            ("image", "The image has a tag that is not only latest.", ["tag", "image"]),
            ("check", "CI blocks the merge when tests fail.", ["test", "merge"]),
            ("secret", "The secret is not baked into the image.", ["secret"]),
            ("run", "The service keeps durable data off the instance disk.", ["disk", "database"]),
        ],
    },
    "dbt": {
        "title": "dbt capstone",
        "brief": "Describe one mart: its grain, the staging model that renames raw columns, and the test that would catch a fanout.",
        "criteria": [
            ("grain", "The mart grain is one sentence.", ["grain"]),
            ("staging", "Raw names are renamed in staging.", ["staging"]),
            ("test", "A test catches a duplicate key.", ["unique", "test"]),
            ("ref", "The mart refs another model instead of selecting raw.", ["ref"]),
        ],
    },
}


def list_capstones() -> list[dict]:
    return [
        {"track": track, "title": item["title"], "brief": item["brief"], "criteria": [label for _id, label, _words in item["criteria"]]}
        for track, item in CAPSTONES.items()
    ]


def review_capstone(track: str, text: str, extra_hits: set[str] | None = None) -> dict:
    item = CAPSTONES[track]
    blob = text.lower()
    hits = []
    misses = []
    for criterion_id, label, words in item["criteria"]:
        held = criterion_id in (extra_hits or set()) or any(word in blob for word in words)
        (hits if held else misses).append({"id": criterion_id, "label": label})
    total = len(item["criteria"])
    score = round(len(hits) / total, 4) if total else 0
    passed = score >= 0.8
    if passed:
        note = "The rubric holds. A mentor can still comment."
    else:
        missing = ", ".join(miss["label"] for miss in misses)
        note = f"Still missing: {missing}"
    return {
        "track": track,
        "title": item["title"],
        "mode": "demo",
        "score": score,
        "passed": passed,
        "review": note,
        "hits": [hit["id"] for hit in hits],
    }
