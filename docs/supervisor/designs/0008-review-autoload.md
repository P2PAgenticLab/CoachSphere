# Design 0008: Load due cards when Reviews opens

ADR: `docs/adr/0008-review-autoload.md`.

## UX

Opening `/reviews` while signed in shows the due prompts without another click. "Show the answer" is on each card. The "Show due cards" button remains and reloads the list. Signed out: the existing sign-in note. Empty: "Nothing is due."

The page stays a Client Component because the token is in the browser.

## API

No change. `GET /v1/me/reviews` is called on open.

## Data

No migration.

## Tests

Playwright: after a missed quiz is saved, `/reviews` shows the prompt and "Show the answer" without clicking "Show due cards".

## Accessibility

The prompt is text. The reveal control is still a button.

## Learning basis

Dunlosky et al. (2013). The product starts the retrieval attempt when the page opens. It does not claim a measured gain.
