# ADR 0075: Add a Friday capstone clinic as a published Pega BSA lesson

Status: accepted.

## Context

The BSA month 2 checkpoints module runs Friday checks on room, exception, measure, and cutover. The month 2 path has no session where the learner brings a whole capstone back into the room to be taken apart link by link — the clinic where a broken trace, a soft scope line, or an unowned story is found before a reviewer or a panel finds it.

## Options

1. Let the advanced final be the only end-of-month assessment.
2. Add a published lesson with a worked example and a ten-question quiz, placed at the end of the BSA month 2 checkpoints module, as a month 2 lesson.

## Decision

Option 2. The lesson teaches the clinic as a repeatable Friday practice: one capstone on the table, the chain checked in order — outcome, stages, deciding field, stories, scope — every break named and assigned a repair before the next week starts. The learner's own work is the material.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2 checkpoints module, at the end of the module list, with plan month 2.
