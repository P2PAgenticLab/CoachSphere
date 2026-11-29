# Design 0004: Reveal the review answer after an attempt

ADR: `docs/adr/0004-review-reveal.md`.

## UX

1. Signed-in learner opens `/reviews` and chooses "Show due cards".
2. Each card shows the lesson id and the prompt. Again and Good are not on screen.
3. "Show the answer" reveals the stored answer, then Again and Good.
4. An empty answer shows "This card has no stored answer." and still allows a grade.
5. Signed out: the existing sign-in note. Empty deck: "Nothing is due."

The page stays a Client Component because it loads and grades cards after click.

## API

`POST /v1/me/quizzes` and `POST /v1/me/reviews` accept `answer` on each missed item. `GET /v1/me/reviews` returns `answer` on each card. Status codes stay 201, 200, 401, and 422.

## Data

Migration `020_review_answer` adds non-null `answer` with default `""`.

## Tests

- API: a saved answer is returned; a second save does not duplicate; a blank card is filled.
- Unit: `reviewAnswer` picks the correct choice, the multi-select choices, or the sample answer.
- Playwright: the Good button is absent until "Show the answer", then the answer text is visible.

## Accessibility

The reveal and grade controls are buttons with visible names. The answer is text, not color alone.

## Learning basis

Roediger and Karpicke (2006), *Psychological Science*. The product hides feedback until the attempt. It does not claim a measured retention gain.
