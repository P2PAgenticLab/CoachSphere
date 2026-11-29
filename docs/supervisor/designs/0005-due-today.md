# Design 0005: Due cards on the dashboard

ADR: `docs/adr/0005-due-today.md`.

## UX

The signed-in dashboard shows a link under the stat row. The label is "1 card due" or "{count} cards due". The link goes to `/reviews`. Signed-out learners never see the dashboard body.

The dashboard stays a Client Component. It already loads `/v1/me/dashboard` after render.

## API

`GET /v1/me/dashboard` adds `dueReviews: number`. Other fields stay. 200 for the owner, 401 otherwise.

## Data

No migration. Count rows where `user_id` matches and `due_on` is today or earlier.

## Tests

- API: one due card makes `dueReviews` 1.
- Playwright: after a missed quiz, the dashboard link reads "1 card due".

## Accessibility

The count is the link name, so a screen reader hears it. It is not color alone.

## Learning basis

Dunlosky et al. (2013), *Psychological Science in the Public Interest*. The product surfaces due retrieval practice. It does not claim a measured gain.
