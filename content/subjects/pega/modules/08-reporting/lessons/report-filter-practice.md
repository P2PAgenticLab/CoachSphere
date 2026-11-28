# Report filter practice

A report answers a question the business already asks. The filter uses the class the case lives in and the status the life cycle writes. If the life cycle never sets that status, the report cannot find the rows. Do not invent a second filter that lives only in the insight.

Write the question first. "Which cases are waiting on the customer?" needs a status the assignment sets when the case waits. The column names should be words a reviewer can read. A property path with no label is not a report the business can check.

Access rules still apply when the report runs. Test it as the worker who will open it. An unrestricted operator can see rows that worker must not see, so a green result in that session does not prove the filter. Run it once as the worker and compare the count.

An empty report is a finding. Either the status was never written, or the class is wrong. Do not widen the filter until every row appears. Name the class, the status, and the person you ran it as.

### Try this

Name the class, the status, and the operator you will run the report as. Say which rows that operator must not see.
