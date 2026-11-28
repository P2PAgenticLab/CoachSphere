import pytest

from app.config import get_settings
from app.llm import LlmResult, set_llm_provider
from tests.conftest import signup

# These goals are the conversational intake for the four owner profiles:
# target role, technologies and years, then a level for each technology.
PROFILES = [
    {
        "id": "pega-bsa",
        "answers": ["Pega Business Architect", "Salesforce 3 years, Pega 0 years", "intermediate", "beginner"],
        "goal": "Target role: Pega Business Architect. Technologies: Salesforce for 3 years at intermediate level; Pega for 0 years at beginner level.",
    },
    {
        "id": "pega-csa",
        "answers": ["Pega System Architect", "Pega platform 1 year", "beginner"],
        "goal": "Target role: Pega System Architect. Technologies: Pega platform for 1 year at beginner level.",
    },
    {
        "id": "python-backend",
        "answers": ["Python backend engineer", "SQL 2 years, Python 0 years", "intermediate", "beginner"],
        "goal": "Target role: Python backend engineer. Technologies: SQL for 2 years at intermediate level; Python for 0 years at beginner level.",
    },
    {
        "id": "data-engineer",
        "answers": ["Data engineer", "dbt 1 year, Snowflake 4 years", "beginner", "intermediate"],
        "goal": "Target role: Data engineer. Technologies: dbt for 1 year at beginner level; Snowflake for 4 years at intermediate level.",
    },
]


class RecordingLlm:
    def __init__(self) -> None:
        self.goals: list[str] = []

    async def complete_json(self, *, kind: str, user_text: str, weeks: int = 4) -> LlmResult:
        assert kind == "plan"
        self.goals.append(user_text)
        role = user_text.split(".", 1)[0].removeprefix("Target role: ")
        return LlmResult(
            parsed={
                "title": f"Plan for {role}",
                "weeks": [
                    {
                        "goal": f"Week {index}: close a gap for {role}",
                        "lessons": ["csa-build-path"],
                        "practice": "Name the level you still need to reach.",
                    }
                    for index in range(1, weeks + 1)
                ],
            },
            input_tokens=11,
            output_tokens=9,
            provider="openai",
            model="gpt-test",
        )


@pytest.fixture(autouse=True)
def _clear_provider(monkeypatch):
    for name in ("OPENAI_API_KEY", "ANTHROPIC_API_KEY", "GEMINI_API_KEY", "AI_GATEWAY_API_KEY", "LLM_PROVIDER"):
        monkeypatch.delenv(name, raising=False)
    set_llm_provider(None)
    get_settings.cache_clear()
    yield
    set_llm_provider(None)
    get_settings.cache_clear()


def test_profile_goals_name_the_role_and_each_technology():
    for profile in PROFILES:
        assert profile["goal"].startswith(f"Target role: {profile['answers'][0]}.")
        for answer in profile["answers"][1:]:
            if answer in {"beginner", "intermediate", "senior"}:
                assert answer in profile["goal"]
            else:
                for part in answer.split(","):
                    name = part.strip().split(" ")[0]
                    assert name in profile["goal"]


async def test_demo_plan_stays_stable_for_the_bsa_profile(client):
    created = await signup(client, "golden-demo@p2psofttek.com")
    response = await client.post(
        "/v1/coach/plan",
        headers={"Authorization": f"Bearer {created['token']}"},
        json={"goal": PROFILES[0]["goal"], "weeks": 4},
    )
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["mode"] == "demo"
    assert body["plan"]["title"] == "Demo coach plan"
    assert len(body["plan"]["weeks"]) == 4


async def test_mocked_llm_plans_each_profile_from_its_goal(client):
    fake = RecordingLlm()
    set_llm_provider(fake)
    created = await signup(client, "golden-live@p2psofttek.com")
    headers = {"Authorization": f"Bearer {created['token']}"}
    for profile in PROFILES:
        response = await client.post("/v1/coach/plan", headers=headers, json={"goal": profile["goal"], "weeks": 4})
        assert response.status_code == 200, response.text
        body = response.json()
        assert body["mode"] == "live"
        assert body["plan"]["title"] == f"Plan for {profile['answers'][0]}"
        assert len(body["plan"]["weeks"]) == 4
        assert profile["answers"][0] in body["plan"]["weeks"][0]["goal"]
    assert fake.goals == [profile["goal"] for profile in PROFILES]
