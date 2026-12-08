# ADR 0066: Teach the naming standard as a published Pega BSA lesson

Status: accepted.

## Context

The BSA studio module teaches the App Studio boundary and the words that survive Constellation. It does not state the naming standard for cases, stages, and steps: business nouns for cases, outcome phrases for stages, verb-first steps a worker can act on. Names chosen from rule types and screens leak into reports, training, and every conversation the business has about its own work, and they are expensive to change once cases are in flight.

## Options

1. Leave naming to each designer's habit and fix names at review when someone objects.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Words that survive Constellation in the BSA studio module.

## Decision

Option 2. The lesson states the naming rules for cases, stages, steps, and fields, with the tests a name must pass: a business reader can say what happens there, and the name still works in a report sentence. The worked example is a badly named permits case renamed to the standard.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA studio module, after Words that survive Constellation.
