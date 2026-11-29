# Design 0006: Say when the card returns

ADR: `docs/adr/0006-review-return.md`.

## UX

After Again or Good, the card leaves the list. A sentence appears: "This card returns in 1 day." or "This card returns in {days} days." The empty line "Nothing is due." still shows when the deck is empty. Signed-out behavior is unchanged.

## API

`POST /v1/me/reviews/{id}` already returns `intervalDays`. The client reads that number. No schema change.

## Data

No migration.

## Tests

Playwright on the existing review flow: Good on a new card (interval 1, doubled to 2) shows "This card returns in 2 days."

## Accessibility

The sentence is text, not color.

## Learning basis

Cepeda et al. (2006), *Psychological Bulletin*. The product shows its gap. It does not claim the gap is optimal.
