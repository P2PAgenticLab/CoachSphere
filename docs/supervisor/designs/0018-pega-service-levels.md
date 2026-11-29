# Design 0018: Service levels

ADR: `docs/adr/0018-pega-service-levels.md`.

## UX

Learners open `/learn/pega/service-levels`. The page teaches goal, deadline, passed deadline, where the clock sits, and urgency. A worked example is a loan underwriter assignment. The Quiz tab has ten questions. The case-management list shows the lesson after Case lifecycle.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `service-levels`.

## Tests

The case quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the goal.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
