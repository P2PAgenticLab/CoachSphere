# ADR 0037: Teach App Studio data modelling as a published Pega BSA lesson

Status: accepted.

## Context

The BSA studio module teaches the boundary of App Studio and defensible views, but the data object behind the view is where BSA designs quietly break: fields created per screen, the same fact modelled three ways, and copies of records that drift from the source. The BSA shapes data objects in App Studio, and the habits taught there decide whether the case data stays trustworthy.

## Options

1. Leave data modelling to the system architect lessons.
2. Add a published lesson on App Studio data modelling for the BSA, with a worked example and a ten-question quiz, placed at the end of the BSA studio module.

## Decision

Option 2. The lesson models the data the case owns as fields on the case or a data object, points at records that live elsewhere as data references, and keeps one definition per fact.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA studio module (17-bsa-studio), after Constellation words.
