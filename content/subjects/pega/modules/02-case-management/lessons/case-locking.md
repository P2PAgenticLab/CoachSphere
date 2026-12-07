# Case locking

Two people can open the same case. Without a lock, the second save overwrites the first and the first person's work disappears. Pega locks the case so that does not happen quietly.

## Default lock

The default is a pessimistic lock. The first operator who opens the case for update holds the lock. The second operator can look, and cannot save, until the first commits or cancels. That is the right default for a case one person is working.

Do not turn the lock off because a demo needed two browsers in the same case. If two people must edit at once, the design is wrong: split the work into two assignments, or a child case, instead of sharing one unlocked case.

## Read versus update

Opening a review screen that does not save does not need the update lock. Opening a form that can save does. A report that lists cases should not lock every row. Locking on read is how a dashboard freezes the work queue.

## When the lock is stuck

A lock left by a closed browser expires. The timeout is the safety valve, not the design. If operators report that a case is "locked by someone who left," check the timeout and whether a flow is opening the case and never committing. Do not raise the timeout to a day to hide a flow that forgets to commit.

## Worked example

A loan case:

- The underwriter opens the review assignment and edits the decision. That open takes the update lock.
- A second underwriter opens the same case. They see the data and a message that it is locked. They cannot save.
- The first underwriter submits. The lock releases. Get Next Work can offer the case to someone else.
- A manager's report of open loans does not lock any case. It only reads.

If both underwriters must type at the same time, that is two assignments, not one unlocked case.

## Try this

Say which open takes the lock, and which open must not. Then take the quiz.
