import json
import logging

import pytest

from app.config import get_settings
from app.llm import LlmResult, set_llm_provider
from app.logging_config import JsonFormatter, request_id_var
from tests.conftest import signup


class FakeLlm:
    async def complete_json(self, *, kind: str, user_text: str, weeks: int = 4) -> LlmResult:
        return LlmResult(
            parsed={
                "title": "Live plan",
                "weeks": [
                    {"goal": f"Week {index}", "lessons": ["csa-build-path"], "practice": "Trace the case."}
                    for index in range(1, weeks + 1)
                ],
            },
            input_tokens=20,
            output_tokens=30,
            provider="openai",
            model="gpt-test",
        )


@pytest.fixture(autouse=True)
def _clear_provider():
    set_llm_provider(None)
    get_settings.cache_clear()
    yield
    set_llm_provider(None)
    get_settings.cache_clear()


def test_json_logs_include_the_request_id():
    token = request_id_var.set("req-42")
    try:
        record = logging.LogRecord("app.access", logging.INFO, __file__, 1, "request method=GET path=/healthz", (), None)
        line = JsonFormatter().format(record)
    finally:
        request_id_var.reset(token)
    payload = json.loads(line)
    assert payload["request_id"] == "req-42"
    assert payload["message"] == "request method=GET path=/healthz"


async def test_healthz_echoes_the_request_id(client):
    response = await client.get("/healthz", headers={"X-Request-ID": "trace-7"})
    assert response.status_code == 200
    assert response.headers["x-request-id"] == "trace-7"


async def test_admin_sees_tokens_and_cost_per_learner(client):
    set_llm_provider(FakeLlm())
    learner = await signup(client, "usage-learner@p2psofttek.com", name="Ada")
    admin = await signup(client, "metrics-admin@p2psofttek.com", name="Admin")
    saved = await client.post(
        "/v1/coach/plan",
        headers={"Authorization": f"Bearer {learner['token']}"},
        json={"goal": "Pega System Architect", "weeks": 2},
    )
    assert saved.status_code == 200, saved.text
    admin_headers = {"Authorization": f"Bearer {admin['token']}"}
    summary = await client.get("/v1/admin/usage", headers=admin_headers)
    assert summary.status_code == 200, summary.text
    row = next(item for item in summary.json()["usage"] if item["email"] == "usage-learner@p2psofttek.com")
    assert row["tokens"] == 50
    assert row["calls"] == 1
    assert row["costUsd"] == pytest.approx(0.000021)
    metrics = await client.get("/metrics", headers=admin_headers)
    assert metrics.status_code == 200
    assert "coachsphere_llm_tokens" in metrics.text
    assert "usage-learner@p2psofttek.com" in metrics.text
    forbidden = await client.get("/metrics", headers={"Authorization": f"Bearer {learner['token']}"})
    assert forbidden.status_code == 403
    hidden = await client.get("/v1/admin/usage", headers={"Authorization": f"Bearer {learner['token']}"})
    assert hidden.status_code == 403
