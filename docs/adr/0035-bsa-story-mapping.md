# ADR 0035: Teach story mapping as a published Pega BSA lesson

Status: accepted.

## Context

The BSA stories module teaches slicing stories and writing their criteria, but the stories are usually listed flat, in the order they were mentioned. A flat list hides the case: nobody can see which stage a story serves, where the path has no story at all, or what the first release actually walks.

## Options

1. Keep the flat backlog and let refinement sort out coverage.
2. Add a published lesson on story mapping back to stages, with a worked example and a ten-question quiz, placed at the end of the BSA stories module.

## Decision

Option 2. The lesson lays the stages across the top, hangs each story under the stage it serves, reads the gaps as missing stories, and cuts the first release as a walking skeleton across every stage.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA stories module (16-bsa-stories), after The assumption log.
