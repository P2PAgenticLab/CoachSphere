# Drill: case design misses

A drill is practice against the clock. You read a case life cycle you did not draw, find the design misses, and state each fix in one sentence. The point is speed with accuracy: the same misses appear in project after project, and a BSA who spots them in a review saves the build team a rework cycle.

## The misses that repeat

A stage named as one step's outcome, such as Approved, is a miss. A stage is a phase of work with its own steps; an outcome belongs on a transition. A rejection with no alternate stage is a miss: the case has nowhere honest to go, so workers park it or delete it. An assignment routed to a named person is a miss. People go on leave; a work queue holds the assignment until someone on the team takes it.

A child case created to hold data the parent already owns is a miss. A child case is for work with its own life cycle, not for a second copy of the applicant's address. A stage with no entry condition written down is a softer miss: two teams will read it two ways, and both will be sure they are right.

## How a drill runs

Read the life cycle once without marking anything. Read it again and mark each miss with the stage or step it sits on. Then write the fix as one sentence a builder could act on: not "routing is wrong" but "route the review assignment to the underwriting queue, not to a named underwriter". A fix that names no object is an opinion.

Time the pass. Ten minutes for one case type is a fair start. When the same miss survives two drills, it stops being a drill topic and becomes a checklist line for your next DCO.

## Worked example

A loan case has four stages: Intake, Review, Decision, and Approved. Three misses are planted.

- Approved is a stage with one step, Notify customer. That is an outcome wearing a stage name. The fix: make Decision the last stage, with Approve and Reject transitions, and put Notify customer as a step after approval.
- Review routes its only assignment to Maria, the senior underwriter. The fix: route to the Underwriting work queue; Maria's team pulls from it.
- A child case, Address check, copies the applicant address from the parent and stores it again. The fix: drop the child case and put the address fields on the parent, where the review step already reads them.

Each fix names the object, the change, and the reason in one sentence. That is the whole drill.

## Try this

Take a case type you know. List its stages and mark one miss from this lesson in it, with the one-sentence fix. Then take the quiz.
