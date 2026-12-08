# ADR 0042: Teach the stories checkpoint as a published Pega BSA lesson

Status: accepted.

## Context

The BSA stories module teaches slicing a story to one release and keeping an assumption log. It has no checkpoint, so stories are never read back against the bar before a sprint takes them. A story that covers three stages or names no persona is discovered during the sprint, where slicing it costs the team its plan.

## Options

1. Leave story quality to sprint planning and the team's judgement.
2. Add a published checkpoint lesson with a worked example and a ten-question quiz, placed after An assumption log.

## Decision

Option 2. The checkpoint tests each story for one persona, one stage, and one demoable outcome, and sends the rest back to be sliced or logged as assumptions. The worked example is a claims backlog where one story passes, one is sliced, and one is logged as an assumption.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA stories module, after An assumption log.
