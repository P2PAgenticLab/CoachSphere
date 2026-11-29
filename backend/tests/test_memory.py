from app.llm import LlmResult, set_llm_provider
from tests.conftest import signup


class RecordingLlm:
    def __init__(self) -> None:
        self.goals: list[str] = []

    async def complete_json(self, *, kind: str, user_text: str, weeks: int = 4) -> LlmResult:
        self.goals.append(user_text)
        return LlmResult(
            parsed={
                "title": "Demo coach plan",
                "weeks": [
                    {"goal": "Week 1", "lessons": ["csa-build-path"], "practice": "Name the step."}
                    for _ in range(weeks)
                ],
            },
            input_tokens=1,
            output_tokens=1,
            provider="fake",
            model="fake",
        )


async def test_memory_is_viewable_resettable_and_added_to_the_plan_prompt(client):
    learner = await signup(client, "memory-learner@p2psofttek.com", name="Memory Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    quiz = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "final", "correct": 4, "total": 10, "day_label": "Final"},
    )
    assert quiz.status_code == 201
    empty = await client.get("/v1/me/memory", headers=headers)
    assert empty.json()["summary"] == ""
    refreshed = await client.post("/v1/me/memory", headers=headers)
    assert refreshed.status_code == 200, refreshed.text
    summary = refreshed.json()["summary"]
    assert "Memory Learner" in summary
    assert "Weak topics: final" in summary
    fake = RecordingLlm()
    set_llm_provider(fake)
    try:
        plan = await client.post("/v1/coach/plan", headers=headers, json={"goal": "Ship a case", "weeks": 4})
        assert plan.status_code == 200, plan.text
        assert plan.json()["plan"]["title"] == "Demo coach plan"
        assert fake.goals[0].startswith(f"Progress note: {summary}\n")
        assert fake.goals[0].endswith("Ship a case")
    finally:
        set_llm_provider(None)
    cleared = await client.delete("/v1/me/memory", headers=headers)
    assert cleared.json()["summary"] == ""
    again = await client.get("/v1/me/memory", headers=headers)
    assert again.json()["summary"] == ""
