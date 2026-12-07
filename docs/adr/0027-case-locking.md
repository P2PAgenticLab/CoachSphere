# ADR 0027: Teach case locking as a published Pega lesson

Status: accepted.

## Context

Case lifecycle mentions a lock in one paragraph. A learner still has to decide which open takes the lock, why a report must not, and what to do when two people must edit at once. Turning the lock off for a demo is a common defect.

## Options

1. Leave the lock as that paragraph.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Routing and work queues.

## Decision

Option 2. The lesson keeps the default pessimistic lock, separates a saving form from a report, and treats a stuck lock's timeout as a safety valve. The worked example is a loan review.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in Case management, after Routing and work queues.
