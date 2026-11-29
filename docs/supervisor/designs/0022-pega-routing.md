# Design 0022: Routing and work queues

ADR: `docs/adr/0022-pega-routing.md`.

## UX

Learners open `/learn/pega/routing-and-queues`. The page teaches a work queue, a worklist, and Get Next Work. A worked example is a loan intake queue and an underwriter worklist. The Quiz tab has ten questions. The case-management list shows the lesson after Service levels.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `routing-and-queues`.

## Tests

The case quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about a team intake step.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
