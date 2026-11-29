# Routing and work queues

An assignment is work a person must do. Routing decides whose list it lands on. Get Next Work is how that person picks the next assignment. These are three different choices. Mixing them up is how a case sits with the person who created it while the team that should own it never sees it.

## Worklist or work queue

A worklist is one operator's list. Route there when a named person must do the step: the underwriter who already picked up the loan, the manager who has to approve this one case.

A work queue is a team's list. Route there when any qualified person can do the step: intake, a first review, a fraud check that a group covers. The case does not belong to whoever opened it. It belongs to the queue until someone pulls it.

Do not route a team step to the operator who created the case. That person may be on leave, and the rest of the team will not see the work.

## Who is qualified

The route should name the skill or the team, not a hardcoded operator id you typed during a demo. A work group plus a skill (underwriting, fraud, Spanish) lets the queue offer the assignment to people who can do it. If you hardcode a name, the next org change breaks the flow.

## Get Next Work

Get Next Work pulls the next assignment for the operator who clicked it. Urgency decides the order. A passed-deadline assignment with raised urgency should come out before a fresh one. Get Next Work does not choose the route. The route already ran when the step started. If the wrong queue has the assignment, fix the route. Do not tell operators to click around until they find it.

## Worked example

A loan case has two human steps.

- Intake is a team step. Route it to the Lending intake work queue. Any intake specialist can pull it with Get Next Work.
- Underwriter review is a named step after someone has picked the file up. Route that assignment to the underwriter's worklist.
- If the underwriter's goal is missed, the service level raises urgency. Get Next Work then offers that assignment sooner. The route does not change.

The person who created the case is not the route, unless that person is also the underwriter who owns the review.

## Try this

For one case you know, name one step that belongs on a work queue and one that belongs on a worklist. Then take the quiz.
