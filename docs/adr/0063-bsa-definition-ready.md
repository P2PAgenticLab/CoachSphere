# ADR 0063: Teach the definition of ready as a published Pega BSA lesson

Status: accepted.

## Context

The stories module teaches slicing, the assumption log, and the story quality bar. It does not state when a piece of BSA work is ready to hand to a build team: the stage named, the deciding field known, the data source confirmed, the open questions owned. Work handed over unready returns as questions during the sprint, and the sprint pays for the workshop that should have happened before it.

## Options

1. Let each team keep its own unwritten sense of ready.
2. Add a published lesson with a worked example and a ten-question quiz, placed after The story quality bar in the BSA stories module.

## Decision

Option 2. The lesson states the definition of ready as six checks the BSA runs before handover, and shows a story that is well written but not ready, and what closes the gap. The worked example is a claims story waiting on a data feed.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA stories module, after The story quality bar.
