# Production observability

A Cloud Run service in production needs three signals you can name: the request log for one trace, the latency of the requests that finished, and the error rate over a short window. If you cannot open a single failing request and see its revision, its status, and its latency, you are guessing which deploy hurt.

Put a request id on the log line and on the response header you already return. The same id should appear when the service calls the database, so a slow query and a slow request are one story. An id that changes between the edge and the app splits the story in half.

Page on the error rate and on startup failures, not on a single log line that contains the word error inside a successful body. A page that fires all day will be muted. Write the condition as a rate over a few minutes, and say who is on call.

Keep a log sample from a healthy revision next to the alert. When the new revision moves traffic, compare the error rate to that sample before you move the rest. The signal is how you decide the traffic shift, not a chart you open after the incident.

Do not log the request body when it can hold a secret or a learner's answer. Log the route, the status, the revision, the latency, and the request id. That is enough to find the bad revision. The body belongs in a trace you have permission to open, not in a log everyone in the project can read.

### Try this

Name the error-rate window you would page on and the fields you will put on one log line.
