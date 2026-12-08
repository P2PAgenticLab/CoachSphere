# The case design review checklist

A case design review is a checklist run in order, not a tour of the diagram. The reviewer checks structure, not style. Each item passes or produces a finding, and a finding names the stage, the defect, and what done looks like.

## The checklist

One. The outcome is stated in one sentence a sponsor can check. If the outcome needs a paragraph, the design is not ready to review.

Two. Every stage is named in the business's words. A stage named after a rule type or a screen tells the reviewer the design was drawn from the tool outward.

Three. The deciding field is visible. Somewhere in the design, a named field with named values chooses the next stage or the route. A route nobody can point at is a route nobody agreed.

Four. Every alternate rejoins or ends on purpose. An alternate that fades out leaves cases in it. The reviewer follows each alternate to its end.

Five. Every stage has an owner. A stage worked by a queue still names the role that answers for it. Unowned stages stall silently.

Six. Views match steps. Each step's view shows the fields that step needs, and decision fields are read-only where the step should not change them.

Seven. Service levels are named where the business feels time: the goal and the deadline for the stages the sponsor asks about. A case with no clock on its urgent stage will discover the clock in production.

## Writing a finding

A finding is three parts: where, what is missing, and what would close it. "The alternate is confusing" is an opinion. "The second-look alternate in Inspection has no rejoin; add a return to Grading carrying the inspector note" is a finding. The designer can act on the second without a meeting.

The review stops at structure. Naming, colour, and the order of fields inside a view are not findings unless they hide a field the step needs.

## Worked example

A loan case design, reviewed before build. Stages: intake, verify, decide, disburse.

Item one passes: the outcome is one sentence — a decision and, if approved, funds within five working days. Item two passes: the business named every stage. Item three passes: the field Credit band, with values prime, standard, and referral, chooses the route at decide.

Item four fails. The referral alternate sends a case to a manual review stage, and from there the diagram shows no path back to decide. Finding: the referral alternate in Decide has no rejoin; add a return to Decide carrying the reviewer's note.

Item five passes: each stage names its owning role. Item six fails. The decide view shows Credit band as editable, so an underwriter could change the band that routed the case to them. Finding: make Credit band read-only on the decide view; it is set at verify.

Item seven passes: decide carries a two-day goal the sponsor asked for. Two findings, both structural, both fixable without a workshop. The design goes back for those two, not for a general rethink.

## Try this

Take a case design you know and run items three and four on it: point at the deciding field, then follow every alternate to its end. Then take the quiz.
