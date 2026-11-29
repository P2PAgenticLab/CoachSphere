# ADR 0013: A mentor grade needs all four STAR fields

Status: accepted.

## Context

The mentor form posts situation, task, action, result, and a comment. An empty submit still calls the API. The confirmation or the error is painted as ordinary text, so a screen reader can miss it.

## Options

1. Keep posting empty fields.
2. Block the save until situation, task, action, and result are filled, and put that status in a polite live region.

## Decision

Option 2. The comment stays optional. The live region is the same paragraph that already shows "Graded: …" or the API error.

Feedback is more useful when it names the task and what happened, not only a score (Hattie, J., and Timperley, H. (2007). The power of feedback. *Review of Educational Research, 77*(1), 81–112). This form collects that structure. It does not measure whether the feedback improved the next attempt.

## API and data

No new route and no migration. The existing grade endpoint still validates the mentor role. No new service. Min instances stay 0.

## Security

The client check does not replace the API. A non-mentor still cannot save a grade.

## Rollout

Ship on `/mentor`.
