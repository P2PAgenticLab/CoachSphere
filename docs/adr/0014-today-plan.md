# ADR 0014: Today's dashboard card opens the plan

Status: accepted.

## Context

The dashboard names today's plan day as plain text. The learner still has to find Plan in the nav to open that day.

## Options

1. Leave the title as text.
2. Make the title a link to `/plan` when a day is scheduled. "Nothing scheduled" stays text.

## Decision

Option 2. The link name is the day title, so the control says what it opens.

A learner who can see the next task is more likely to start it. That is the planning half of self-regulated learning (Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. *Theory Into Practice, 41*(2), 64–70). This change only adds the link. It does not measure whether more learners open the plan.

## API and data

No new route and no migration. The dashboard already returns `today.title`. No new service. Min instances stay 0.

## Security

The plan page still loads only the signed-in learner's plan.

## Rollout

Ship on the dashboard stat row.
