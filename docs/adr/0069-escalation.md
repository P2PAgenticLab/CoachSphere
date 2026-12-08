# ADR 0069: Teach the escalation standard as a published Pega BSA lesson

Status: accepted.

## Context

The BSA scope module teaches the field that chooses the next stage and the alternate that rejoins. It does not teach what a BSA does when the work hits something the case design cannot absorb: a policy nobody will decide, a date the build cannot meet, a dependency that slips. Risks raised late, or raised as noise, both cost the sponsor the chance to act.

## Options

1. Leave escalation to project habit and the sponsor's tolerance.
2. Add a published lesson with a worked example and a ten-question quiz, placed after The alternate that rejoins in the BSA scope module.

## Decision

Option 2. The lesson sets one standard: escalate when a risk threatens a committed outcome and the team in the room cannot remove it, and escalate with the outcome at stake, the decision needed, and the date by which it is needed.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA scope module, after The alternate that rejoins.
