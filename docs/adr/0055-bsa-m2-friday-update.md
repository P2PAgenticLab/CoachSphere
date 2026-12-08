# ADR 0055: Teach the Friday stakeholder update as a published Pega BSA lesson

Status: accepted.

## Context

Stakeholders judge a project by its Friday update, and most updates are written as activity: meetings held, workshops run, stories touched. A sponsor cannot act on activity. The BSA path teaches measures and retros for the team, but not the outward-facing Friday note that carries those measures to the people who fund and unblock the work.

## Options

1. Leave stakeholder updates to individual habit and project templates.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Pega BSA advanced final in the BSA month 2 checkpoints module.

## Decision

Option 2. The lesson gives the update a fixed shape: what moved, what is blocked and who can unblock it, and what decision is needed by when. The worked example is a claims project's Friday update, before and after the shape is applied.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2 checkpoints module, after Pega BSA advanced final.
