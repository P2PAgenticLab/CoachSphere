# ADR 0057: Teach handling sponsor objections with evidence as a published Pega BSA lesson

Status: accepted.

## Context

A sponsor objection is usually argued at the level of confidence: the sponsor has run claims for twenty years, the BSA has a slide. The BSA path teaches measures, demos, and decision records, but never joins them into the one skill they exist for: answering an objection with evidence drawn from the case itself, in the room, without turning the answer into a status contest.

## Options

1. Leave objection handling to experience and the negotiation lesson.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Done for one stage in the BSA month 2, second half module.

## Decision

Option 2. The lesson classifies the objection first (fact, forecast, or value), then answers each kind with its matching evidence: the case's own numbers, a pilot or a sample, or a decision record that gives the value a decider. The worked example is a sponsor objecting to the review threshold, answered with the case's send-back data.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2, second half module, after Done for one stage.
