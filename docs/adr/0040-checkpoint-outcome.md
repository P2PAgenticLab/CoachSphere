# ADR 0040: Teach the outcomes checkpoint as a published Pega BSA lesson

Status: accepted.

## Context

The BSA outcome module teaches starting from the outcome and tracing the happy path. It has no checkpoint, so a learner can finish the module holding outcome statements nobody can check. An outcome with no measure cannot be defended at DCO and cannot be judged after go-live.

## Options

1. Leave outcome quality to the sponsor conversation outside the path.
2. Add a published checkpoint lesson with a worked example and a ten-question quiz, placed after The happy path a BSA can trace.

## Decision

Option 2. The checkpoint asks one question of each outcome: can the sponsor check it with a measure that already exists. The worked example rewrites a claims outcome from faster to a number of days with a baseline, and sends one outcome back.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA outcome module, after The happy path a BSA can trace.
