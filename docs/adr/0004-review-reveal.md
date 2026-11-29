# ADR 0004: Hide the review answer until the learner asks

Status: accepted.

## Context

A missed quiz question becomes a review card. The deck showed the prompt and the Again / Good buttons together. The learner could grade the card without trying to recall the answer. The correct choice was not stored on the card.

## Options

1. Keep grading without an answer. Fast, and it does not test recall.
2. Show the answer on the same screen as the prompt. The learner can read it instead of retrieving it.
3. Store the correct choice and show it only after the learner asks. Grade buttons appear after that.

## Decision

Option 3. `review_cards.answer` holds the correct choice text (or the sample answer for a short question). `GET /v1/me/reviews` returns it. The review screen shows the prompt first, then "Show the answer", then Again / Good.

This follows the testing effect: a retrieval attempt before feedback improves later recall more than restudy (Roediger, H. L., and Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255). This change does not measure that gain. It only puts the attempt before the answer.

## API and data

- Alembic `020_review_answer` adds `answer` text, default empty. Existing cards stay valid.
- Quiz save and `POST /v1/me/reviews` accept `answer` (max 500). A later save fills an empty answer and does not duplicate the card.
- No new service, no new secret, min instances stay 0.

## Security

The answer is the learner's own missed question. The route stays behind the same user token. One learner cannot read another's cards.

## Rollout

Ship with the app. Old cards show "This card has no stored answer." until a later miss fills the text.

## Consequences

A card still uses the two-box interval from ADR 0002 when that change is merged. This ADR does not change the interval.
