# ADR 0024: The plan states how long the lesson is

Status: accepted.

## Context

A personal-plan lesson task says to study the page and take the quiz. It does not say how long that page is. A learner choosing a 2-hour week cannot see that the next lesson is 40 minutes.

## Options

1. Leave the duration only on the lesson page.
2. Start the lesson task with the page's duration in minutes.

## Decision

Option 2. The catalog summary already carries `durationMinutes`. The plan reads it. The sentence that follows is unchanged: read the worked example first when the page has one.

This is a planning aid, not a new spacing algorithm. It does not measure whether learners finish more lessons. Zimmerman, B. J. (2002). Becoming a self-regulated learner. *Theory Into Practice, 41*(2), 64–70, describes planning time as part of forethought. This change shows the number. It does not test that theory.

## API and data

No new route and no migration. No new service. Min instances stay 0.

## Security

The number is already on the lesson. Nothing secret is added.

## Rollout

Every personal-plan lesson task starts with the minutes.
