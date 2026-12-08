# Design 0047: Drill: requirements misses

ADR: `docs/adr/0047-drill-requirements.md`.

## UX

Learners open `/learn/pega/bsa-drill-requirements`. The page teaches the three shapes of a requirements miss, the questions the drill asks of any requirement, and how a miss is rewritten in the room. A worked example drills a speed promise, an approval with no threshold, and a retention line that belongs to a policy owner. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-drill-requirements`.

## Tests

The BSA quiz-bank test and the backend BSA catalog test expect the new id at the end of the module list and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a requirements miss is.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
