# ADR 0053: Teach turning demo feedback into stories as a published Pega BSA lesson

Status: accepted.

## Context

Demo feedback arrives as a pile: praise, defects, taste, and real scope gaps in the same breath, usually captured as one person's rough notes. The BSA path teaches sprint review evidence, but not the conversion step, where raw comments become stories the team can estimate, or are honestly closed as not-a-story. Feedback that is not converted is re-argued at the next demo.

## Options

1. Leave feedback conversion inside the sprint review material.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Done for one stage in the BSA month 2, second half module.

## Decision

Option 2. The lesson sorts every comment into defect, story, taste, or question, and gives each sort a different next action with an owner. The worked example is a claims demo with five comments and the stories, fixes, and closures they produce.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2, second half module, after Done for one stage.
