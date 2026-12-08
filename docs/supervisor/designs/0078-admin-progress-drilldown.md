# Design 0078: Admin progress drill-down

ADR: `docs/adr/0078-admin-progress-drilldown.md`.

## UX

Admins open `/admin`. The learner table gains a Plan column and a View button on each row. View opens a panel under the table headed with the learner's name and email, showing the plan title, percent complete, streak, hours spent, reviews due, certificate, and weak topics, with a Close button that returns to the list. A failed load names the problem in place of the panel. The CSV download, invite form, and tokens table keep working as before.

## API

New route `GET /v1/admin/learners/{learner_id}/dashboard` on the accounts router, guarded by `current_admin`. It returns the `_dashboard_for` payload for that learner plus `id`, `email`, and `displayName`. A missing learner, or one outside the admin's org, is 404. `GET /v1/admin/learners` rows gain `planTitle`.

## Data

No migration. The dashboard is assembled from existing plan, quiz result, study session, certificate, lab result, mentor grade, and review card rows.

## Tests

API tests cover the four access cases: an admin reads a learner's dashboard and sees the same plan title and percent complete as the learner's own dashboard; a non-admin gets 403; an org admin asking for a learner outside the org gets 404 while their own org's learner reads fine; a learner asking for another learner gets 403. Playwright signs up the seeded admin, gives a learner a plan and a quiz through the API, opens `/admin`, and sees the drill-down panel with the plan title and weak topic after clicking View.

## Accessibility

The View and Close controls are real buttons with text labels. The panel is a labelled section named for the learner, and its fields are a definition list, so a screen reader reads each label with its value.
