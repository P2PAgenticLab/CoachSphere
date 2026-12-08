# ADR 0068: Teach the plain-language standard for views as a published Pega BSA lesson

Status: accepted.

## Context

The BSA studio module teaches what App Studio is for and how stage words survive Constellation. It does not teach the language bar for the view itself: labels a case worker can act on, instructions that say what happens next, and error text that names the fix. A view written in system words forces the worker to guess, and the guess becomes a defect the BSA owns.

## Options

1. Leave view wording to reviewer taste inside the existing studio lessons.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Words that survive Constellation in the BSA studio module.

## Decision

Option 2. The lesson sets one standard: every label, instruction, and error on a view is written in the words the persona uses at work, at a reading level the persona can act on without help, and every error names the field and the fix.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA studio module, after Words that survive Constellation.
