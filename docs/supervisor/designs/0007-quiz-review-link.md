# Design 0007: Link from a missed quiz to Reviews

ADR: `docs/adr/0007-quiz-review-link.md`.

## UX

After Grade quiz, if any item is incorrect, a link under the score reads "Review the questions you missed" and goes to `/reviews`. A perfect score has no link. The score line stays.

The quiz panel is already a Client Component.

## API

No change. The grade payload already has `results[].correct`.

## Data

No migration.

## Tests

Playwright: sign up, open the CSA build-path quiz, choose the first option on each question, grade, see the link, and follow it to `/reviews`.

## Accessibility

The link name is the sentence. It is not color alone.

## Learning basis

Roediger and Karpicke (2006), *Psychological Science*. The product offers another retrieval attempt. It does not claim a measured gain.
