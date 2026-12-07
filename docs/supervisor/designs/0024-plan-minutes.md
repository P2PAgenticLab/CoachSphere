# Design 0024: Plan minutes

ADR: `docs/adr/0024-plan-minutes.md`.

## UX

A lesson task on the personal plan starts with "N minutes." The rest of the sentence is unchanged. The quiz task does not repeat the minutes.

## API

No change.

## Data

No migration. `durationMinutes` is already on the lesson summary.

## Tests

The personal-plan unit test expects a lesson task detail to start with a number of minutes. Playwright runs the demo interview and sees that phrase.

## Accessibility

The minutes are part of the visible task text.

## Learning basis

Zimmerman (2002). The plan shows the time. No measured comparison.
