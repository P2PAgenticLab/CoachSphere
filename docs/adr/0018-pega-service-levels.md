# ADR 0018: Teach service levels as a published Pega lesson

Status: accepted.

## Context

The case lifecycle page names goal, deadline, and escalation in one paragraph. A BSA still has to decide where the clock sits and what passed deadline does. That decision is a common design-review defect: a timer on a screen, or an escalation with no owner.

## Options

1. Leave the paragraph as the only teaching.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Case lifecycle.

## Decision

Option 2. The lesson separates goal, deadline, and passed deadline, places the clock on an assignment or the case, and treats urgency as a number rather than a clock. The worked example is a two-day loan decision.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain against a page that lacks the example.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in Case management, after Case lifecycle.
