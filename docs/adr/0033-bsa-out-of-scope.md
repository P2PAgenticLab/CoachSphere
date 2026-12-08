# ADR 0033: Teach out-of-scope statements as a published Pega BSA lesson

Status: accepted.

## Context

The BSA scope module teaches what is in scope and how changes are controlled, but the out-of-scope list is usually two vague lines written to end an argument. Vague exclusions do not hold: each reader keeps their own version of what was excluded, and the excluded work returns as an assumption at build or UAT.

## Options

1. Leave exclusions as a short paragraph in the scope document.
2. Add a published lesson on out-of-scope statements that hold, with a worked example and a ten-question quiz, placed at the end of the BSA scope module.

## Decision

Option 2. The lesson writes each exclusion as a named item with the reason it is out and where the reader goes instead, so the statement can be pointed at when the excluded work reappears.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA scope module (15-bsa-scope), after The alternate that rejoins.
