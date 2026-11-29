import pytest

from app.config import get_settings
from tests.conftest import signup


def _headers(created: dict) -> dict:
    return {"Authorization": f"Bearer {created['token']}"}


@pytest.fixture(autouse=True)
def _clear_settings():
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


async def test_signup_is_limited_per_ip(client, monkeypatch):
    monkeypatch.setenv("SIGNUP_RATE_LIMIT", "2")
    get_settings.cache_clear()
    first = await client.post(
        "/v1/auth/signup",
        json={"email": "limit-one@p2psofttek.com", "password": "super-secret", "display_name": "One"},
    )
    second = await client.post(
        "/v1/auth/signup",
        json={"email": "limit-two@p2psofttek.com", "password": "super-secret", "display_name": "Two"},
    )
    blocked = await client.post(
        "/v1/auth/signup",
        json={"email": "limit-three@p2psofttek.com", "password": "super-secret", "display_name": "Three"},
    )
    assert first.status_code == 201
    assert second.status_code == 201
    assert blocked.status_code == 429
    assert "signup" in blocked.json()["detail"].lower()


async def test_chat_and_quiz_are_limited_per_learner(client, monkeypatch):
    monkeypatch.setenv("CHAT_RATE_LIMIT", "1")
    monkeypatch.setenv("QUIZ_RATE_LIMIT", "1")
    get_settings.cache_clear()
    first = await signup(client, "chat-limit@p2psofttek.com", name="First")
    second = await signup(client, "chat-limit-other@p2psofttek.com", name="Second")
    chat = {
        "subjectId": "pega",
        "lessonId": "csa-build-path",
        "trackId": "employee",
        "message": "Where does a ruleset live?",
    }
    opened = await client.post("/v1/coach/chat", headers=_headers(first), json=chat)
    blocked = await client.post("/v1/coach/chat", headers=_headers(first), json=chat)
    other = await client.post("/v1/coach/chat", headers=_headers(second), json=chat)
    assert opened.status_code == 200, opened.text
    assert blocked.status_code == 429
    assert other.status_code == 200, other.text

    quiz = {"topic": "Cases", "correct": 8, "total": 10, "day_label": "Day 1"}
    saved = await client.post("/v1/me/quizzes", headers=_headers(first), json=quiz)
    again = await client.post("/v1/me/quizzes", headers=_headers(first), json=quiz)
    other_quiz = await client.post("/v1/me/quizzes", headers=_headers(second), json=quiz)
    assert saved.status_code == 201, saved.text
    assert again.status_code == 429
    assert other_quiz.status_code == 201, other_quiz.text
