# ADR 0007: Link a missed quiz to the review deck

Status: accepted.

## Context

A missed quiz question is saved as a review card when the learner is signed in. The quiz result told them the score and stayed on the lesson. Nothing pointed at the deck where the same question comes back.

## Options

1. Leave the learner on the score line.
2. Open the review deck automatically. That interrupts a learner who wants to read the explanation first.
3. After any miss, show a link to the review deck.

## Decision

Option 3. The link is "Review the questions you missed" and it goes to `/reviews`. A perfect score does not show it.

A test after study improves later recall more than restudy alone (Roediger, H. L., and Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255). The link only offers that next test. This change does not measure retention.

## API and data

No new route and no migration. The quiz grade response already marks each item correct or not. Cost stays at the idle floor.

## Security

The link is a page the learner already has. Cards are still loaded only for the signed-in user.

## Rollout

Ship on the lesson quiz. A signed-out learner who missed a question still sees the link, and the deck asks them to sign in.
