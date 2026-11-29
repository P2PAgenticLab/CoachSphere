# Design 0010: Mark all notifications read

ADR: `docs/adr/0010-mark-all-read.md`.

## UX

When any row is unread, a Mark all read button sits beside the heading. After it succeeds, every row says Read and the per-item buttons are gone. The button is hidden when everything is already read. Signed out: the existing error line.

The screen stays a Client Component. Its other copy is still English, and this button matches that.

## API

`POST /v1/me/notifications/read-all` returns `{ updated: number }`. 200 for the owner. 401 without a token.

## Data

No migration. Update unread rows for that user.

## Tests

- API: after plan, mentor, and certificate notes exist, read-all marks every one read.
- Playwright: a plan for today creates a note, Mark all read removes Mark read, and Read is visible.

## Accessibility

The control is a button with a visible name.

## Learning basis

None. This does not change practice, spacing, or grading.
