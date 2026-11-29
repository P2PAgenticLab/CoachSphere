# ADR 0008: Open the review deck on the due cards

Status: accepted.

## Context

The review page waited for "Show due cards" before it asked the API. A learner who followed a link to `/reviews` saw a heading and a button, not the question. The retrieval attempt did not start until a second click.

## Options

1. Keep the extra click.
2. Load due cards when the page opens, and keep the button as a refresh.

## Decision

Option 2. The first render starts the same load the button uses. A signed-out visitor still sees the sign-in note. The button stays so a learner can reload after grading.

Practice testing helps only if the learner actually attempts the item (Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., and Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1), 4–58). This change puts the due prompt on screen. It does not measure a gain.

## API and data

No new route and no migration. Cost stays at the idle floor.

## Security

The load still uses the signed-in token. Another learner's cards are not returned.

## Rollout

Ship on `/reviews`. The existing button still works.
