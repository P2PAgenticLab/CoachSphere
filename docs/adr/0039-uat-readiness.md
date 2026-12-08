# ADR 0039: Teach UAT readiness as a published Pega BSA lesson

Status: accepted.

## Context

The BSA checkpoints module teaches traces and sprint review evidence. It does not teach what must be true before user acceptance testing starts. UAT that opens with a persona who cannot sign in, no seeded cases, and stories with no pass line burns the business's days and reports the delay as a testing problem.

## Options

1. Leave UAT preparation to the delivery team outside the BSA path.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Sprint review evidence, not opinion.

## Decision

Option 2. The lesson makes readiness a check the BSA runs before the testers start: personas can sign in, data is seeded for each branch, and every story carries a pass line. The worked example is a claims case held one day because one persona had no access.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA checkpoints module, after Sprint review evidence, not opinion.
