from app.llm import LlmResult, set_llm_provider
from tests.conftest import signup


PYTHON = "def total(values):\n    if not values:\n        return 0\n    return sum(values)\n\ndef test_total():\n    assert total([]) == 0\n    assert total([1, missing]) == 1\n"


async def test_capstone_review_counts_toward_the_certificate(client):
    set_llm_provider(None)
    learner = await signup(client, "capstone@p2psofttek.com", name="Capstone Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    briefs = await client.get("/v1/capstones")
    tracks = {item["track"] for item in briefs.json()["capstones"]}
    assert tracks == {"python", "pega-bsa", "pega-csa", "agentic-ai", "cloud-devops", "dbt"}

    weak = await client.post(
        "/v1/me/capstones",
        headers=headers,
        json={"track": "python", "text": "I made a script that prints hello to the screen."},
    )
    assert weak.status_code == 201, weak.text
    assert weak.json()["mode"] == "demo"
    assert weak.json()["passed"] is False

    strong = await client.post("/v1/me/capstones", headers=headers, json={"track": "python", "text": PYTHON, "url": "https://example.com/lab"})
    assert strong.status_code == 201, strong.text
    assert strong.json()["passed"] is True

    await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={"topic": "final", "correct": 10, "total": 10, "day_label": "Final"},
    )
    issued = await client.post("/v1/me/certificates", headers=headers, json={"track": "python"})
    assert issued.status_code == 201, issued.text
    assert issued.json()["capstoneCounted"] is True
    assert issued.json()["score"] == round((1.0 + strong.json()["score"]) / 2, 4)
    set_llm_provider(None)


class FakeCapstone:
    async def complete_json(self, *, kind: str, user_text: str, weeks: int = 4) -> LlmResult:
        assert kind == "capstone"
        return LlmResult(
            parsed={"criteria": ["grain", "staging", "test", "ref"]},
            input_tokens=5,
            output_tokens=5,
            provider="openai",
            model="fake",
        )


async def test_live_review_can_mark_criteria(client):
    set_llm_provider(FakeCapstone())
    try:
        learner = await signup(client, "capstone-live@p2psofttek.com")
        headers = {"Authorization": f"Bearer {learner['token']}"}
        reviewed = await client.post(
            "/v1/me/capstones",
            headers=headers,
            json={"track": "dbt", "text": "A short note that does not name the rubric words at all."},
        )
        assert reviewed.status_code == 201, reviewed.text
        assert reviewed.json()["mode"] == "live"
        assert reviewed.json()["passed"] is True
    finally:
        set_llm_provider(None)
