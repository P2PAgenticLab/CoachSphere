# Job schedulers

A job scheduler is for work that should happen even when nobody is clicking. A nightly load, a morning sweep of queued failures, a refresh of a reference list. It is not a substitute for a queue processor on a user action. If the user is waiting, use the queue. If the clock is the trigger, use the scheduler.

Give the job a window. A job that may run at any second will collide with the online day. A sweep at 02:00 with a timeout you chose is a design. A job with no end time can still be running when the next one starts, and the two runs will fight over the same rows. Say whether a second run waits, skips, or is refused.

The job needs an operator the same way a queue processor does. Use a service requestor and an access group that can run the integration and cannot edit rules. Do not schedule the administrator. A failed job should write a log a person can find, and it should leave a case or a log row, not only a node log that rotates away.

Idempotence is the other half. A job that inserts a row every night without a key will duplicate Monday's file if Tuesday's run also sees it. The scheduler does not deduplicate for you. The activity or the queue message needs a key and a test that a second run does not double the count.

Document the cron, the access, and the failure in the same note. "Every weeknight at 02:00, the claims service requestor sweeps failed queue items and stops at 04:00." That sentence is the design. The scheduler is how you implement it.

### Try this

Write the clock time, the access the job uses, and what a second overlapping run should do.
