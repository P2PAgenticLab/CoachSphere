# Sprint review evidence, not opinion

A sprint review is where the team shows what the case does now. It is not a meeting about how the sprint felt. The BSA's job in the room is to keep the review on evidence: a case a sponsor can follow, the values that chose its path, and the measures the business named at DCO.

## What counts as evidence

Evidence is a case traced through its stages. You name the case id, the stage it is in, and the field value that sent it there. A slide that lists finished stories is a claim, not evidence. A screenshot of a rule form is not evidence either, because the sponsor cannot judge a rule form against the outcome they asked for.

Measures count when the business named them. The goal time for a stage, the count of cases that breached it, the number that resolved without a return. Hours worked and rules written measure the team, not the outcome.

## The order of the review

Start from the outcome the sprint was meant to move. Then demo one case at a time, in stage order, and let the sponsor stop you at any stage. A story that was not demoed is not done, and the review names it as not done before anyone talks about next sprint.

Close with the misses. A stage nobody could trace, a field value nobody could explain, a measure that moved the wrong way. The misses are the first items of the next sprint, written down in the room.

## When the demo fails

A step will fail in front of the sponsor one day. Show the failure, name the stage it belongs to, and log it as the first fix. Hiding a failed step behind slides teaches the sponsor that reviews are theatre, and the same failure returns at UAT where it costs more.

## Worked example

The sprint goal was the loan intake outcome: an application reaches a decision without a second request for documents. The BSA opens case L-1042 and traces it. Create took the applicant's details. The deciding field Income verified held the value No, so the case took the alternate stage Manual document review instead of Straight-through decision. The BSA shows the value on the case, not a diagram of where the field would sit.

The goal time the business named for Manual document review was one business day. The case sat there for three. The BSA shows that number and names it a miss. Then the document upload step fails during the demo. The BSA stops, names the stage, and writes the failure as the first fix for the next sprint. The sponsor leaves knowing what works, what missed, and what is being fixed first. No slide claimed more than the trace showed.

## Try this

Pick one case from your current sprint and write the three lines you would show at the review: the case id and stage, the deciding field and its value, and one measure the business named. Then take the quiz.
