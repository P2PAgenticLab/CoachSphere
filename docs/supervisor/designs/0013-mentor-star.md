# Design 0013: STAR fields before a mentor grade

ADR: `docs/adr/0013-mentor-star.md`.

## UX

Save grade with any of situation, task, action, or result blank shows "Fill situation, task, action, and result before you save." and does not call the API. A successful or rejected save still uses that paragraph. The paragraph is `aria-live="polite"`.

The page stays a Client Component. Its other copy is English, and this sentence matches it.

## API

No change.

## Data

No migration.

## Tests

Playwright: open `/mentor`, choose Save grade with empty fields, and see the sentence.

## Accessibility

The status is text in a polite live region, not color.

## Learning basis

Hattie and Timperley (2007), *Review of Educational Research*. The form requires the task and the result. It does not claim a measured gain.
