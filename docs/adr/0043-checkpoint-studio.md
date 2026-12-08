# ADR 0043: Teach the App Studio checkpoint as a published Pega BSA lesson

Status: accepted.

## Context

The BSA studio module teaches what App Studio is for and the words that survive Constellation. It has no checkpoint, so the case a BSA shapes in App Studio is never compared against the scope record before build hardens it. An editable field on a review view, or a stage nobody agreed, is found by testers instead of by the BSA.

## Options

1. Leave App Studio checking to UAT and the testers.
2. Add a published checkpoint lesson with a worked example and a ten-question quiz, placed after Words that survive Constellation.

## Decision

Option 2. The checkpoint opens the case type, compares its stages with the scope record, and reads each view for the fields its step needs. The worked example is a loan case where an editable approved amount on a review view is made read-only and a field no story uses is removed.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA studio module, after Words that survive Constellation.
