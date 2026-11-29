# ADR 0005: Show due review cards on the dashboard

Status: accepted.

## Context

A missed question becomes a due card, and the review deck hides the answer until the learner asks (ADR 0004). The dashboard did not say that any cards were waiting, so the retrieval practice depended on the learner remembering to open Reviews.

## Options

1. Leave the deck as a page the learner must find.
2. Email a reminder. That needs a mail provider and is not the idle-cost path.
3. Count cards due today on the dashboard the learner already opens, and link to Reviews.

## Decision

Option 3. `GET /v1/me/dashboard` adds `dueReviews`, the count of that learner's cards with `due_on` on or before today. The dashboard links to `/reviews` with the count in the label.

Prompting a retrieval attempt when items are due is the practice-testing recommendation in Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., and Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1), 4–58. This change does not measure a learning gain. It only makes the due set visible.

## API and data

No migration. The count is a query on `review_cards`. No new service and no new secret. Min instances stay 0.

## Security

The count is for the signed-in learner only, same as the rest of the dashboard.

## Rollout

Ship with the app. A learner with no cards sees "0 cards due".
