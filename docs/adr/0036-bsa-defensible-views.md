# ADR 0036: Teach defensible views as a published Pega BSA lesson

Status: accepted.

## Context

The BSA studio module teaches the boundary of App Studio and the words of Constellation, but reviews still fail on views nobody can explain: fields added because the property existed, review screens a user can edit, and actions sitting where no assignment owns them. A BSA who cannot defend a view field by field cannot hold the design in a review.

## Options

1. Leave view choices to the earlier UI lessons and the reviewer.
2. Add a published lesson on views a BSA can defend in review, with a worked example and a ten-question quiz, placed at the end of the BSA studio module.

## Decision

Option 2. The lesson gives the BSA one question per field — who needs this, at this step, to do what — and keeps review views read-only and actions on the assignment view.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA studio module (17-bsa-studio), after Constellation words.
