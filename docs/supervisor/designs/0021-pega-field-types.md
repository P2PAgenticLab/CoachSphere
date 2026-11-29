# Design 0021: Field types and data references

ADR: `docs/adr/0021-pega-field-types.md`.

## UX

Learners open `/learn/pega/field-types`. The page teaches a single value, a page list, a value group, embedded data, and a data reference. A worked example is a loan case. The Quiz tab has ten questions. The data-model list shows the lesson after Data pages.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `field-types`.

## Tests

The data quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about a single loan amount.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
