from app.interview import _BANKS, score_interview


def test_demo_rubric_scores_without_a_model():
    strong = score_interview(
        "pega-bsa",
        {
            "outcome": "Leave with an outcome and the stages.",
            "story": "As the clerk I file the document so that the case can move.",
            "playback": "Play the happy path with the worker.",
        },
    )
    assert strong["mode"] == "demo"
    assert strong["passed"] is True
    assert strong["correct"] == 3
    weak = score_interview("python-backend", {"function": "print it", "missing": "same thing", "test": "it ran"})
    assert weak["passed"] is False
    assert "Return the count" in weak["results"][0]["feedback"]


async def test_interview_routes_stay_on_the_rubric(client):
    listed = await client.get("/v1/interview/pega-csa")
    assert listed.status_code == 200
    body = listed.json()
    assert body["mode"] == "demo"
    assert "keywords" not in str(body["questions"])
    scored = await client.post(
        "/v1/interview/pega-csa",
        json={
            "answers": {
                "ruleset": "Save it in the team's ruleset and start in App Studio.",
                "status": "A stage is the phase. A status is the label.",
                "trace": "Build a case and trace it.",
            }
        },
    )
    assert scored.status_code == 200
    assert scored.json()["passed"] is True
    missing = await client.get("/v1/interview/unknown-role")
    assert missing.status_code == 404
    behavioral = await client.get("/v1/interview/behavioral")
    assert behavioral.status_code == 200
    assert len(behavioral.json()["questions"]) == 10
    assert "keywords" not in str(behavioral.json()["questions"])
    answers = {item["id"]: " ".join(item["keywords"]) for item in _BANKS["behavioral"]}
    scored_behavioral = await client.post("/v1/interview/behavioral", json={"answers": answers})
    assert scored_behavioral.status_code == 200
    assert scored_behavioral.json()["passed"] is True
    assert scored_behavioral.json()["total"] == 10
