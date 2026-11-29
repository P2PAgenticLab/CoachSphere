# Design 0009: Why line after the review answer

ADR: `docs/adr/0009-review-explanation.md`.

## UX

After "Show the answer", the answer text appears, then "Why: …" when an explanation was stored. No explanation means no why line. Again and Good stay where they are.

## API

`explanation` on each missed item, max 500, default empty. `GET /v1/me/reviews` returns `explanation` on each card.

## Data

Migration `021_review_explanation`.

## Tests

- API: a saved explanation is returned with the card.
- Playwright: after reveal, the why line is visible.

## Accessibility

The why line is text with a visible label. It is not color alone.

## Learning basis

Shute (2008), *Review of Educational Research*. Feedback follows the attempt. The product does not claim a measured gain.
