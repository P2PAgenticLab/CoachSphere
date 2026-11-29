# Design 0023: Comprehensions

ADR: `docs/adr/0023-python-comprehensions.md`.

## UX

Learners open `/learn/python/comprehensions`. The page teaches list and dict comprehensions and when a side effect belongs in a for loop. A worked example filters ports. Two coding labs ask for squares and for passing scores. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown, JSON, and two coding labs. The module list gains `comprehensions`.

## Tests

The intermediate quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a square comprehension builds.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
