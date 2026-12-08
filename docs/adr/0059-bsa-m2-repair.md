# ADR 0059: Teach repairing a broken case design as a published Pega BSA lesson

Status: accepted.

## Context

The month 2 advanced modules teach duplicates, cutover, and what done means. They do not teach what a BSA does when a live case design breaks: an alternate that never rejoins, a deciding field nobody can see, a stage cases enter and never leave. Teams improvise the repair and often rebuild the stage, making the defect worse.

## Options

1. Leave repair to the support team and keep the BSA path on new design only.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Done for one stage in the BSA month 2, second half module.

## Decision

Option 2. The lesson teaches a repair order: reproduce with one case, name the break point, make the smallest fix, then retest the whole path. The worked example is a returns case whose inspection alternate never rejoins the main path.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2, second half module, after Done for one stage.
