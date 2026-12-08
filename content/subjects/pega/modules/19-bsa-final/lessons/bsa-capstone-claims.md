# Capstone: a claims case end to end

A claim is a case with money at the end of it, and that changes what the design must prove. The claimant is owed a decision they can understand. The insurer is owed a record that survives audit. The BSA's pass is the same five parts as any capstone — outcome, life cycle, deciding field, stories, scope line — but each part is checked harder, because a wrong route here is a wrong payment.

## The deciding field is a coverage question

In intake, the deciding field is usually about urgency or type. In claims, it is about cover: does the policy respond to this loss at all. That field is captured once, at the start, from evidence the claimant can supply. Everything downstream — assessment, repair, settlement — assumes the answer. If the coverage answer can change silently mid-case, every stage built on it is unsound. The design makes a changed coverage answer reopen the case at the stage where the answer was given, not patch the payment at the end.

## Alternate paths must rejoin

Some claims are disputed. A dispute is an alternate path, not a second case. It leaves the main life cycle at the decision the claimant challenges, and it rejoins at the stage the new decision affects. The record of the original decision stays on the case. A design that deletes the first decision to make room for the second has destroyed the audit trail to save a screen.

## Worked example

A motor insurer takes a claim for a rear-end collision.

- Outcome: a claimant with a straightforward claim has a settlement offer within ten working days, and every claimant can see what stage the claim is in without calling.
- Life cycle: Report, Verify cover, Assess, Decide, Settle. The dispute path leaves at Decide and rejoins at Assess when the new evidence changes the assessment, or at Decide when it only changes the offer.
- Deciding field: is the loss covered under the policy in force on the date of the collision. One field, answered at Verify cover from the policy record and the claimant's account of the date.
- Stories: as a claimant, I upload photographs of the damage at Report, so assessment starts from evidence rather than a phone description. As an assessor, I see the coverage answer and the policy limit on the same view as the damage estimate, so I never approve work the policy does not fund.
- Scope line: this release covers motor claims under the standard policy. Injury claims and third-party litigation are out, and a claim that turns into either leaves this case type at Decide with its record intact.

Trace it back: the stories serve Assess and Report, the coverage field splits covered work from the decline path at Verify cover, and the stages serve the ten-day outcome. The chain holds, and the money follows the record.

## Try this

Take a claim you know. Write the coverage field in one sentence, and name the stage a dispute leaves from and the stage it rejoins. Then take the quiz.
