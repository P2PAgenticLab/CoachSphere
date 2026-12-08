# ADR 0054: Teach the Friday retro as a published Pega BSA lesson

Status: accepted.

## Context

The month 2 checkpoint module runs Friday checks on rooms, exceptions, measures, and cutover. It has no retro: a Friday hour where the team reads the measures that moved and picks the one change that earns next week. Retros elsewhere in the path are conversations; without a measure discipline they produce feelings and a list of complaints nobody owns.

## Options

1. Leave the retro as an untaught team habit.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Pega BSA advanced final in the BSA month 2 checkpoints module.

## Decision

Option 2. The lesson runs the retro off three numbers the case already produces, and ends with one change, one owner, and one check date. The worked example is a claims team's Friday retro with its measures and the single change it chose.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2 checkpoints module, after Pega BSA advanced final.
