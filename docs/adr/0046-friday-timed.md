# ADR 0046: Teach the Friday timed case drill as a published Pega BSA lesson

Status: accepted.

## Context

The BSA checkpoints module has two Friday checkpoint lessons that trace a case and a scope line. Neither is run against a clock, so a learner can trace slowly with the material open and call that fluency. The stage a learner cannot trace under time is the stage that will stall in a review meeting.

## Options

1. Leave the Friday checkpoints untimed and trust the trace.
2. Add a published lesson with a worked example and a ten-question quiz, placed after UAT readiness for the BSA.

## Decision

Option 2. The drill traces one case in ten minutes, forbids rescuing the trace from Dev Studio, and ends with one written miss. The worked example is a returns case traced across three Fridays, with the stall moving from the third stage to the alternate's rejoin.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA checkpoints module, after UAT readiness for the BSA.
