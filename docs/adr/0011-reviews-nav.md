# ADR 0011: Show due reviews in the lesson navigation

Status: accepted.

## Context

The review deck loads when the learner opens `/reviews`. From a lesson, the primary nav lists Lessons, Coach, Plan, and Dashboard. It does not mention the cards that are due, so the learner has to remember the deck exists.

## Options

1. Leave the deck off the lesson nav.
2. Add a Reviews link, and append the due count when the learner is signed in and at least one card is due.

## Decision

Option 2. The link goes to `/reviews`. With no token, or with an empty deck, the label is "Reviews". With due cards, the label is "Reviews (N)". The count is the length of `GET /v1/me/reviews`, which already returns only cards due today or earlier.

Practice testing is useful when the learner can reach the items without hunting for them (Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., and Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1), 4–58). This change puts the count in the nav. It does not measure a gain.

## API and data

No new route and no migration. No new service. Min instances stay 0.

## Security

The request uses the signed-in token. The count is that learner's due cards only. A failed request leaves the label as "Reviews".

## Rollout

Ship in the lesson header. The rest of the app that does not use that header is unchanged.
