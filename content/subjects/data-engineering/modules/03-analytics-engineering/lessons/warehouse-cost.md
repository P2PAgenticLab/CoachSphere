# Warehouse sizing and cost

A Snowflake warehouse is compute. Storage is billed whether or not a warehouse is running. The size of the warehouse changes how fast a query finishes and how many credits it burns while it runs. A bigger warehouse is not a place to store more rows. It is a faster engine for the same SQL.

Size the warehouse for the job. A dbt run of heavy marts may need a larger warehouse for the hour it builds, then a suspend. An analyst browsing a mart may share a smaller one. Putting both on one always-on large warehouse makes the browse cheap in time and expensive in credits, and it makes the build compete with the browse. Separate them when the patterns differ.

Auto-suspend is the default you should be able to explain. When the last query ends, the warehouse stops after the timeout you set. A timeout of many hours is how a quiet evening still spends. A timeout of zero suspends immediately and can add resume latency to the next query. Pick the timeout from how often the next query arrives, not from a fear of the first cold start.

A queued query is a signal. If the warehouse is full of other people's work, a larger size or a separate warehouse is a capacity decision. If one model scans a huge table because the incremental filter is wrong, a larger warehouse hides the bug and raises the bill. Look at the query before you buy speed.

Dev should not run on the production warehouse. A rebuilt dev schema on prod compute will contend with the morning dashboard and can spend prod credits on a branch. Give dev a warehouse you can suspend hard, and a schema that is not prod. Cost reviews are part of the project, not a surprise at the end of the month.

### Try this

Name the warehouse a dbt build should use, and the suspend timeout you would set for a warehouse that is idle overnight.
