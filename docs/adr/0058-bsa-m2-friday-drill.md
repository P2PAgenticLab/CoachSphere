# ADR 0058: Teach the Friday mixed drill as a published Pega BSA lesson

Status: accepted.

## Context

The month 2 Friday lessons each check one thing at a time: the room, the exception, the measure, the cutover. A learner can pass each single check and still lose the thread of one case when the outcome, the scope line, the story, and the view are asked about together. Real review meetings mix all four without warning.

## Options

1. Leave the Friday checks separate and let the advanced final be the only mixed test.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Pega BSA advanced final in the BSA month 2 checkpoints module.

## Decision

Option 2. The lesson runs one case through four lenses in one sitting: the outcome, the scope line, the story, and the view. The worked example is a storm-damage claim case.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2 checkpoints module, after Pega BSA advanced final.
