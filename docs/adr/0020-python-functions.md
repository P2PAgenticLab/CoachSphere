# ADR 0020: Teach functions and return as a published Python lesson

Status: accepted.

## Context

The fundamentals module summary says the learner will meet functions. The published pages jump from first programs to exceptions and then to lists. A learner can call `int` without knowing what a missing `return` gives back, or why a default list is shared.

## Options

1. Leave functions as a sentence inside another page.
2. Add a published lesson with a worked example and a ten-question quiz, placed after exceptions.

## Decision

Option 2. The lesson covers parameters, defaults, a return on every path, and the mutable-default trap. Two coding labs ask for a count and for a fresh list on each call.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in fundamentals, after Exceptions and with.
