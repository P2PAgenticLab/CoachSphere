# Design 0015: Coach writing and error status

ADR: `docs/adr/0015-coach-status.md`.

## UX

"The coach is writing…" is `aria-live="polite"`. The error line, including the signed-out sentence, is `aria-live="assertive"`. The words stay visible. Nothing is duplicated in a hidden node.

The panel stays a Client Component.

## API

No change. Send still refuses to call the coach without a token.

## Data

No migration.

## Tests

Playwright: enter the desk, open a lesson while signed out, send a message, and see the sign-in sentence on an assertive live region.

## Accessibility

WCAG 2.2 4.1.3. The status is the visible sentence.

## Learning basis

None beyond the existing coach contract. This change announces status. It does not change what the coach is allowed to say.
