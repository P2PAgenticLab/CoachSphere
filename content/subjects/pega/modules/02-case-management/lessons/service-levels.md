# Service levels

A service level is a promise about time. Pega keeps three clocks on that promise: goal, deadline, and passed deadline. The goal is the soft time, the point where the work should already be done. The deadline is the hard time. Passed deadline is the moment the promise is broken and someone else must hear about it.

## Where the clock sits

Put the service level on the assignment a person must finish, or on the case when the whole case has a customer promise. Do not put it on a screen. A screen has no owner and no queue. An assignment does: it sits with an operator or a work queue, and the escalation can route or notify that owner.

Goal, deadline, and passed deadline are not three copies of the same rule. Each can have its own action. A typical shape:

- Goal: notify the current owner.
- Deadline: notify the owner and their manager.
- Passed deadline: route the assignment to a queue a lead watches.

An empty escalation, added because the tab was there, does not help the operator. If you cannot name the person or the queue, you do not have a service level yet. You have a timer.

## Urgency

Urgency is a number, not a clock. The service level can raise urgency when a clock fires, so Get Next Work offers the late assignment sooner. Urgency does not replace the clock. A case can be urgent and still have no deadline, and a case can be late with urgency left at the default. Set both on purpose.

## Worked example

A loan case promises a decision in two business days. The underwriter assignment is the clock, because that is the work a person holds.

- Goal: 1 business day. Action: notify the underwriter.
- Deadline: 2 business days. Action: notify the underwriter and the lending lead.
- Passed deadline: immediately after the deadline. Action: route the assignment to the Lending exceptions queue and raise urgency by 10.

The case itself does not get a second, competing clock. The customer promise is the assignment's deadline. A child fraud review, if one exists, keeps its own service level, because a different team owns that work.

## Try this

Name the owner of the passed-deadline action before you add the rule. Then take the quiz. The questions ask which clock is which, and where the service level belongs.
