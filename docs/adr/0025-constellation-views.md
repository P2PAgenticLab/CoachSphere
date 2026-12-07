# ADR 0025: Teach Constellation views as a published Pega lesson

Status: accepted.

## Context

The UI module has one page on sections, harnesses, and Constellation. It does not teach the choice a builder makes on a view: which fields this step needs, which are read-only, and where the action sits. An editable amount on a review view is a common defect.

## Options

1. Leave that choice inside the existing UI page.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Sections, harnesses, and Constellation.

## Decision

Option 2. The lesson binds a view to a step, keeps review fields read-only, and puts the action on the assignment view. The worked example is a loan intake view and a review view.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the UI module, after Sections, harnesses, and Constellation.
