# Design 0012: Certificate status announcement

ADR: `docs/adr/0012-certificate-status.md`.

## UX

`/verify/[id]` keeps the visible certificate card. A visually hidden polite live region carries the title, the learner, and the percent once the record loads. A missing id announces the missing sentence. The PDF link's accessible name is "Download the PDF" plus the title. The LinkedIn button's accessible name says it opens a new tab.

## API

No change.

## Data

No migration.

## Tests

Playwright: sign up, record an 8 of 10 final, issue the Pega BSA certificate, open the public page, and see the heading, the named PDF link, and the LinkedIn button name.

## Accessibility

WCAG 2.2 4.1.3. The live region is `aria-live="polite"` and visually hidden so it does not duplicate the card for sighted readers. The PDF name is the accessible name, not color.

## Learning basis

None. This is an accessibility status message.
