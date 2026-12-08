# ADR 0029: Teach data requirements as a published Pega BSA lesson

Status: accepted.

## Context

The BSA module has a requirements workshop, but it does not teach the data half of a requirement: which fields a stage needs, where each value comes from, and which are required before the case can move. Builders guess at formats and required fields, and the guesses surface as defects at UAT.

## Options

1. Leave data fields to be settled during build, stage by stage.
2. Add a published lesson on the data requirements a BSA writes before build, with a worked example and a ten-question quiz, placed at the end of the BSA module.

## Decision

Option 2. The lesson has the BSA write, for each field, the stage that needs it, the source of the value, whether it is required, and how it is checked. It separates a single value from a data reference and from a list.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA module (10-bsa), after Interview: scope questions.
