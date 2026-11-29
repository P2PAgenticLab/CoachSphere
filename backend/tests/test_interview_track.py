from app.interview_track import ROLES, interview_plan, score_rubric


def test_every_role_has_a_two_week_plan_and_a_rubric():
    kinds = ["mock", "scenario", "star", "resume", "checkpoint"]
    for role in ROLES:
        plan = interview_plan(role)
        assert plan["weeks"] == 2
        assert plan["rubric"] == ["situation", "task", "action", "result"]
        assert [session["kind"] for session in plan["sessions"]] == kinds + kinds
        assert len({session["prompt"] for session in plan["sessions"]}) == 10
    missing = False
    try:
        interview_plan("unknown-role")
    except KeyError:
        missing = True
    assert missing


def test_rubric_scores_the_four_beats():
    strong = score_rubric(
        "pega-bsa",
        "The sponsor asked for an outcome. I played back the path. We agreed the scope.",
    )
    assert strong["passed"] is True
    assert strong["score"] == 1
    assert [item["id"] for item in strong["dimensions"]] == ["situation", "task", "action", "result"]
    weak = score_rubric("python-developer", "I wrote some code.")
    assert weak["passed"] is False
    assert weak["score"] == 0
    assert all(item["note"].endswith("is missing.") for item in weak["dimensions"])


async def test_interview_track_route(client):
    listed = await client.get("/v1/interview-track/data-engineer")
    assert listed.status_code == 200
    assert len(listed.json()["sessions"]) == 10
    scored = await client.post(
        "/v1/interview-track/data-engineer",
        json={"answer": "The model grain needed a test, and the warehouse suspended after the run."},
    )
    assert scored.status_code == 200
    assert scored.json()["passed"] is True
    assert scored.json()["mode"] == "demo"
    missing = await client.get("/v1/interview-track/unknown-role")
    assert missing.status_code == 404
