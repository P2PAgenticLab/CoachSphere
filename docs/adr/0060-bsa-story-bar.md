# ADR 0060: Teach the story quality bar as a published Pega BSA lesson

Status: accepted.

## Context

The stories module teaches slicing a story to one release and keeping an assumption log. It never states the bar a story must clear before a team accepts it into a sprint: one persona, one outcome, one stage, acceptance a tester can run, and the out-of-scope line written down. Without a stated bar, story review is opinion, and weak stories are found in the demo instead of the review.

## Options

1. Leave story quality to reviewer judgement in each sprint.
2. Add a published lesson with a worked example and a ten-question quiz, placed after An assumption log in the BSA stories module.

## Decision

Option 2. The lesson states the bar as checks a reviewer can run, and shows one story failing the bar and the same story rewritten to pass it. The worked example is an employee onboarding story.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA stories module, after An assumption log.
