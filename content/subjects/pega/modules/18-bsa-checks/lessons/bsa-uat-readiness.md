# UAT readiness for the BSA

User acceptance testing is the business checking the case against what it asked for. It is not a second round of build testing with different people. The BSA's work is readiness: making sure the testers can start, can reach every branch, and can say pass or fail in words that were written before the testing began.

## What ready means

Three things are true before UAT opens. The personas who will test can sign in with the access their role needs. Case data is seeded so every stage and every branch value can be reached, including the blank and the exception. Every story carries a pass line, one sentence a tester can mark true or false from what the case shows.

If any of the three is missing, UAT is not ready, whatever the calendar says. A start date is not readiness.

## The readiness check

Run the check before the testers arrive, not in front of them. Sign in as each persona yourself. Open one seeded case per branch and walk it to the stage UAT will test. Read each pass line and ask whether a tester who was never in the DCO session could judge it.

Write the defect route before the first test runs. A miss found in UAT needs an owner and a path back to the build team on the day it is found, not a meeting about where misses go.

## When UAT finds a design miss

UAT finds two kinds of miss. A build defect is an agreed stage that behaves wrong. A design miss is a stage, a field, or a branch the business never agreed to. The defect goes to the build team. The design miss goes back to the scope record and the sponsor, because fixing it changes what was agreed, and that decision is not the tester's or the builder's.

Calling a design miss a defect hides the real problem. The build matched a design the business never signed.

## Worked example

A claims case was set to open UAT on a Monday. The Friday before, the BSA ran the readiness check. The intake persona signed in and the seeded claims reached each stage. The deciding field Claim type had its three values seeded, including the blank that waits for a document.

The adjuster persona could not sign in. Its access group had never been added to the UAT application. The BSA held the start by one day, had the access fixed, and signed in as the adjuster before telling the business to come in. UAT opened on Tuesday with every persona working. The day was spent in readiness, where the fix was cheap, instead of in front of twelve testers, where it would have cost the room.

## Try this

Write the three readiness lines for a case you know: the personas who must sign in, the branch values that must be seeded, and one pass line a tester could judge. Then take the quiz.
