# Design 0011: Reviews link with a due count

ADR: `docs/adr/0011-reviews-nav.md`.

## UX

In the lesson header, Reviews sits next to Dashboard. Signed out, or signed in with nothing due: the label is Reviews. Signed in with due cards: Reviews (N). The link goes to `/reviews`.

The header is already a Client Component. The other nav labels are English, and this one matches them. The accessible name includes the count.

## API

`GET /v1/me/reviews` unchanged. The client counts `cards`.

## Data

No migration.

## Tests

Playwright: enter the desk, sign up, save one missed question, open a lesson, and see Reviews (1).

## Accessibility

The link's accessible name is the full label, including the number. The count is not color alone.

## Learning basis

Dunlosky et al. (2013). The product surfaces the due set from the lesson. It does not claim a measured gain.
