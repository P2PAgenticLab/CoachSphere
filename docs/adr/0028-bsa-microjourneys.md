# ADR 0028: Teach microjourneys as a published Pega BSA lesson

Status: accepted.

## Context

The BSA module teaches the case life cycle and DCO, but it never names the slice of the case one persona actually completes. Learners draw every stage for every user, so an applicant, an underwriter, and a manager all get the same path. Sponsors then review screens for people who will never open them.

## Options

1. Leave personas inside the case design lesson as a passing mention.
2. Add a published lesson on microjourneys with a worked example and a ten-question quiz, placed at the end of the BSA module.

## Decision

Option 2. The lesson defines a microjourney as the stages and steps one persona completes, shows where it starts and ends on the case, and keeps the other personas on their own slices.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA module (10-bsa), after Interview: scope questions.
