# ADR 0034: Teach acceptance criteria as a published Pega BSA lesson

Status: accepted.

## Context

The BSA stories module teaches slicing a story and logging assumptions, but a story without testable acceptance criteria is finished when the developer says so. Criteria written as "works correctly" cannot be tested, so UAT becomes the first real test and the argument about what the story meant happens at the worst time.

## Options

1. Leave acceptance criteria to the test team's cases, written after build.
2. Add a published lesson on acceptance criteria that can be tested, with a worked example and a ten-question quiz, placed at the end of the BSA stories module.

## Decision

Option 2. The lesson writes each criterion as a condition a tester can set up, an action, and an observable result on the case, agreed with the story before the sprint starts.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA stories module (16-bsa-stories), after The assumption log.
