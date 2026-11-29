# ADR 0009: Show the explanation after the review answer

Status: accepted.

## Context

A review card stores the correct answer and hides it until the learner asks. The lesson explanation that was shown on the quiz was not stored, so the deck could not say why that answer holds.

## Options

1. Leave the deck as answer text only.
2. Show the explanation next to the prompt. The learner can read the reason before trying to recall.
3. Store the explanation and show it only after the answer is revealed.

## Decision

Option 3. `review_cards.explanation` holds up to 500 characters. It is returned with the card and rendered under the answer, labeled "Why". An old card with an empty explanation shows the answer alone.

Feedback should follow the attempt, not replace it (Shute, V. J. (2008). Focus on formative feedback. *Review of Educational Research, 78*(1), 153–189). This change shows the explanation the lesson already had. It does not measure learning.

## API and data

Alembic `021_review_explanation` adds the column with a default of empty. Quiz save and `POST /v1/me/reviews` accept `explanation`. A later save fills a blank explanation and does not duplicate the card. No new service. Min instances stay 0.

## Security

The explanation is the learner's own missed question. The route stays behind the same token.

## Rollout

Ship with the review screen. Cards saved before this column have an empty explanation.
