# Definition of ready for BSA work

A story can be well written and still not be ready. Ready is a separate bar: the checks that say a build team can start without coming back with questions the BSA should have closed. The definition of ready is those checks, written down, run before handover.

## The six checks

The stage is named. The work points at one stage of the case, and the team knows what stage comes before and after it.

The deciding field is known. If the work routes, branches, or approves, the field that decides is named, with its values, and someone owns setting it.

The data source is confirmed. Every fact the work reads comes from somewhere named: a field on the case, a data page, a feed with an owner. A story that says the system will know the customer's tier is not ready until the tier has a source.

The view is sketched. The step's screen is known well enough to name its fields. A team cannot build a step it cannot picture.

Acceptance can be run. Each line names a field, a value, and a stage, the same test the story quality bar asks for, checked again at handover because designs move.

Open questions are owned. A question does not block ready if it has an owner and a date, and the work can be built either way the answer lands. A question that changes the build, with no owner, blocks.

## Ready is checked at handover

Ready decays. A story that was ready a month ago may have lost its data feed, its owner, or its stage to a redesign. The checks run again at handover, not when the story was written. That is why ready is a gate and not a label stuck on the story at birth.

A story that fails a check does not enter the sprint with a promise to close it later. Later is where sprints go to stall. It waits, with the failed check named, and the next story that passes takes its place.

## Worked example

A claims case. The story: as an adjuster, I see the customer's coverage tier on the review step, so I can approve repairs up to the tier limit without calling the policy team.

It is well written. One persona, one stage, acceptance a tester can run: the tier shows on the view, and the approval limit matches the tier table.

It is not ready. The tier has no confirmed source. The policy system holds it, the claims case does not, and no feed between them has been agreed. The story fails the data source check.

What closes it: the policy team confirms a nightly feed of tier by policy number, owned by their integration lead, first delivery dated before the sprint starts. The story names the feed as the tier's source. Now it is ready, and it enters the sprint with the check it passed written on it.

## Try this

Take a story your team is about to start and run the six checks on it, naming the first one it fails. Then take the quiz.
