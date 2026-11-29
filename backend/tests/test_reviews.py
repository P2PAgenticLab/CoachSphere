from datetime import date, timedelta

from tests.conftest import signup


async def test_missed_questions_become_due_cards(client):
    learner = await signup(client, "review@p2psofttek.com", name="Review Learner")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    saved = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={
            "topic": "functions",
            "correct": 1,
            "total": 2,
            "day_label": "Day 1",
            "missed": [
                {
                    "question_id": "q-return",
                    "lesson_id": "first-programs",
                    "prompt": "What should a function return?",
                    "answer": "A value the caller can use.",
                    "explanation": "The caller can use the returned value.",
                }
            ],
        },
    )
    assert saved.status_code == 201
    deck = await client.get("/v1/me/reviews", headers=headers)
    assert deck.status_code == 200
    cards = deck.json()["cards"]
    assert len(cards) == 1
    assert cards[0]["prompt"] == "What should a function return?"
    assert cards[0]["answer"] == "A value the caller can use."
    assert cards[0]["explanation"] == "The caller can use the returned value."
    again = await client.post(f"/v1/me/reviews/{cards[0]['id']}", headers=headers, json={"grade": "again"})
    assert again.json()["intervalDays"] == 1
    assert again.json()["dueOn"] == (date.today() + timedelta(days=1)).isoformat()
    empty = await client.get("/v1/me/reviews", headers=headers)
    assert empty.json()["cards"] == []
    good_setup = await client.post(
        "/v1/me/quizzes",
        headers=headers,
        json={
            "topic": "functions",
            "correct": 0,
            "total": 1,
            "day_label": "Day 2",
            "missed": [{"question_id": "q-return", "lesson_id": "first-programs", "prompt": "What should a function return?"}],
        },
    )
    assert good_setup.status_code == 201
    # The same question is not duplicated, and it is not due again until tomorrow.
    assert (await client.get("/v1/me/reviews", headers=headers)).json()["cards"] == []


async def test_a_blank_card_learns_its_answer(client):
    learner = await signup(client, "review-fill@p2psofttek.com", name="Review Fill")
    headers = {"Authorization": f"Bearer {learner['token']}"}
    first = await client.post(
        "/v1/me/reviews",
        headers=headers,
        json={"missed": [{"question_id": "q-old", "lesson_id": "loops", "prompt": "When does a loop stop?"}]},
    )
    assert first.status_code == 201
    filled = await client.post(
        "/v1/me/reviews",
        headers=headers,
        json={
            "missed": [
                {
                    "question_id": "q-old",
                    "lesson_id": "loops",
                    "prompt": "When does a loop stop?",
                    "answer": "When the condition is false.",
                }
            ]
        },
    )
    assert filled.json()["added"] == 0
    cards = (await client.get("/v1/me/reviews", headers=headers)).json()["cards"]
    assert cards[0]["answer"] == "When the condition is false."
    board = (await client.get("/v1/me/dashboard", headers=headers)).json()
    assert board["dueReviews"] == 1
