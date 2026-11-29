# ADR 0006: Tell the learner when a review card returns

Status: accepted.

## Context

After Again or Good, the card leaves the due list. The API already returns `intervalDays` and `dueOn`. The screen did not say when the card would come back, so the doubling rule was invisible.

## Options

1. Leave the card to disappear.
2. Keep the card on screen with its next date. The due list would mix future cards with today's work.
3. Remove it from the due list and show one sentence: it returns in N days.

## Decision

Option 3. The sentence uses the interval the server just stored. One day uses the singular sentence. Any longer gap uses the plural sentence with the day count.

The useful gap depends on how long the learner must remember (Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., and Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380). This screen shows the gap the product already chose. It does not estimate a personal horizon, and it is not SM-2.

## API and data

No new route and no migration. The existing grade response is enough. Cost stays at the idle floor.

## Security

The sentence is about the signed-in learner's own card.

## Rollout

Ship with the review screen. A failed grade does not invent a date.
