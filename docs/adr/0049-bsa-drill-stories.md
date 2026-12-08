# ADR 0049: Teach story misses as a published Pega BSA drill

Status: accepted.

## Context

The BSA stories module teaches slicing a story and logging assumptions. It does not train spotting the misses that reach sprint review: a story with two assignees, acceptance written as a feeling, no stage named, and the out-of-scope line missing. Those misses are recognised late, in the demo, when they are expensive.

## Options

1. Leave miss-spotting inside the story slicing lesson.
2. Add a published drill lesson with a worked example and a ten-question quiz, placed after An assumption log in the BSA stories module.

## Decision

Option 2. The drill lists the story misses that repeat, works one story from broken to buildable, and makes the learner repair each miss in the story's own words. The worked example is a claims story carrying three planted misses and their repairs.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA stories module, after An assumption log.
