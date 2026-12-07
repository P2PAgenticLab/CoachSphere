# Design 0026: Generators

ADR: `docs/adr/0026-python-generators.md`.

## UX

Learners open `/learn/python/generators`. The page teaches `yield`, a single walk, and when a list is the right return. A worked example filters error lines. Two coding labs require a generator, not a list. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown, JSON, and two coding labs. The module list gains `generators`.

## Tests

The advanced quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the exact title and the worked example, and sees a quiz prompt about what a call with yield returns.

## Accessibility

The page uses the existing lesson studio. The title locator is exact.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
