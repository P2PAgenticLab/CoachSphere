# Capstone: an intake case end to end

A capstone is the whole BSA pass over one case, in order, with nothing skipped. Outcome, life cycle, deciding field, stories, scope line. Each part is checked against the part before it. If a story cannot be traced to a stage, or a stage cannot be traced to the outcome, the chain is broken and the capstone has found its defect.

## The order is the method

Start from the outcome the sponsor will check, stated as a measure. Then draw the life cycle: the stages a case passes through, in the order the work happens. Then find the one field that decides the path at the point where cases split. Then write stories small enough to finish and demo. Then write the scope line: what this release does, and what it refuses to do.

Reversing the order is the common failure. Stories written before the life cycle exists become a list of screens. A scope line written last, from whatever the stories happened to cover, defends nothing.

## Each link is a check

Outcome to life cycle: every stage must move the measure, or it is decoration. Life cycle to field: the deciding field must be visible to the persona who acts on it, on the view they open. Field to stories: every story names its stage. Stories to scope: anything a story promises that the scope line excludes is a contradiction, and contradictions are resolved in the capstone, not in the sprint.

## Worked example

A housing association takes 900 repair calls a week. Tenants wait on hold, then describe the repair to an agent who types it into a form the tenant never sees.

- Outcome: a tenant can raise a repair and get a booked appointment in one contact, and the association can show the measure — repairs raised without a second call — rising month on month.
- Life cycle: Report, Assess, Book, Do, Confirm. Five stages, each named for what the tenant experiences.
- Deciding field: is the repair an emergency. One field, captured at Report, routes emergencies to a same-day queue and everything else to Book.
- Stories: as a tenant, I describe the repair in my own words so the case starts without an agent retyping it. As a scheduler, I see only slots the assigned trade can reach, so a booking is a promise the team can keep.
- Scope line: this release covers tenant-raised repairs for homes. Landlord-side inspections and contractor invoicing are out, and named as out.

Trace it back: the stories serve Book and Report, the field splits the path at Report, the stages serve the one-contact outcome. The chain holds.

## Try this

Take a case you know and write the five parts in order, one line each. Find the link that does not trace. Then take the quiz.
