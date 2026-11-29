# ADR 0021: Teach field types and data references as a published Pega lesson

Status: accepted.

## Context

The data-page lesson says the case stores the work and data pages borrow reference data. It does not show the field type that makes that sentence true: a single value, a page list, or a data reference. A comma-separated text field is the defect this page is meant to prevent.

## Options

1. Leave the choice of field type as an exercise the learner invents.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Data pages.

## Decision

Option 2. The lesson separates a single value, a page list, a value group, an embedded copy, and a data reference. The worked example is a loan: amount embedded, applicants as a page list, product as a reference.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the data-model module, after Data pages.
