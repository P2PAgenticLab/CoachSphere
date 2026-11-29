# ADR 0022: Teach routing and work queues as a published Pega lesson

Status: accepted.

## Context

Case lifecycle and service levels name a work queue and Get Next Work in passing. A learner still has to decide whether a step belongs to a team or to one person, and what Get Next Work does not decide. Routing the team step to the operator who created the case is a common design-review defect.

## Options

1. Leave routing as a sentence inside the lifecycle page.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Service levels.

## Decision

Option 2. The lesson separates a work queue, a worklist, and Get Next Work. The worked example is a loan: intake on a shared queue, review on the underwriter's worklist, urgency changing pull order only.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in Case management, after Service levels.
