# Queue processors

A connector that runs inside the user request makes the worker wait for the far system. A queue processor takes that work off the request. The case records that the message was queued, the request returns, and a processor thread calls the connector. The user is not holding the screen open for a slow partner.

The processor is not a place to hide a failure. If the partner times out, the message should retry with a limit, and the case should show the failure after that limit. An infinite retry fills the queue and looks like success because the request already returned. Name the retry count and what the case status becomes when the count is spent.

Order matters when two messages touch the same case. A processor that runs them in parallel can apply the second update before the first. Partition or serialize work for one case. Do not assume the queue is a single thread unless you configured it that way.

The message body should be the smallest contract: an identifier the processor can load, not a copy of every clipboard page. A fat message is stale the moment the case changes. The processor reads the current case. It does not trust a snapshot that was queued an hour ago unless the contract says the snapshot is the point.

Security stays on the processor. It should run as a service requestor with the access the integration needs, not as the administrator access group. A failure in the processor must not widen that access to get the call to succeed.

### Try this

Name the retry limit and the case status you show when a queued connector is still failing after that limit.
