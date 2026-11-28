# Connector failure practice

A connector reads another system. The flow should not be the only place that knows the URL. Put the read on a data page whose source is the connector, and put the secret in an authentication profile. The step consults the page. It does not paste the password into the activity.

A timeout is not an empty success. If the other system does not answer, the case waits or stops in a status a person can find. Continuing the happy path with an empty payload approves work that was never checked. Name that status before you build the error path.

Retry a timeout once if the call is safe to repeat. Do not retry a payment. Write down which calls are safe. The error message the worker sees should say what failed and what to do next, not the raw stack from the other system.

Trace one failure. Force the timeout, read the status, and confirm the case did not advance. If the only proof is a green happy path, the failure is still untested.

### Try this

Name the data page, the profile that holds the secret, and the status the case uses on a timeout. Say which call you will not retry.
