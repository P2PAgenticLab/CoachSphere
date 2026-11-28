# Time Travel and fail-safe

Snowflake can read a table as it existed at a point in the past. That feature is Time Travel. You use it when a transform deleted the wrong rows, when you need to compare today with yesterday, or when you want to clone a table as it was before a bad load. You do not use it as a general-purpose history table. If the business needs "what did this customer look like last March?" as a product feature, model that history. Time Travel is an operational window, and it ends.

The query syntax is `AT` or `BEFORE`, with a timestamp, an offset in seconds, or a query id.

```sql
select *
from analytics.marts.orders
at (offset => -86400);
```

An offset is seconds relative to now, and it is negative for the past. `-86400` is one day ago. `BEFORE(STATEMENT => 'query-id')` is how you stand just before a statement you can still identify. `AT(TIMESTAMP => ...)` is the form you use when a person tells you a clock time.

How far back you can go is `DATA_RETENTION_TIME_IN_DAYS` on the object, the schema, or the database. Standard edition allows 0 or 1 day. Enterprise edition allows 0 to 90. The default on a new permanent table is 1 day. Raising it keeps more micro-partitions, and you pay storage for that history. Set it for the tables where a bad deploy would hurt, not blindly on every scratch schema.

Fail-safe is the seven-day period after Time Travel ends, for permanent tables. You cannot query fail-safe. You cannot `AT` it. Snowflake support can attempt a restore, and it is not something to plan a pipeline around. Transient tables have Time Travel and do not have fail-safe. Temporary tables are session scoped, can have Time Travel up to a day, and have no fail-safe. A mart you must be able to restore should be a permanent table. A scratch table in dev can be transient so you are not paying for a safety net you will never call.

`UNDROP TABLE` restores a dropped table while it is still inside the Time Travel retention window. After that window, the name is in fail-safe, and undrop is no longer yours to run. Dropping a table is therefore not a cleanup shortcut on a mart with a one-day retention if you might need it on day three.

Time Travel also enables zero-copy clones of a table, schema, or database at a point in time. A clone is a new name over the same micro-partitions until one side changes. It is a practical way to let dbt CI build against a copy of yesterday's raw data without copying the bytes up front. The clone is still a real object your role must be allowed to create.

Retention is not a substitute for a test. If a singular test would have caught the delete, write the test. Time Travel is how you recover when the test was not there yet.

### Try this

Write a query that reads `analytics.marts.customers` as it was three hours ago, using `AT` and an offset in seconds. Three hours is 10800 seconds. Do not filter the rows in SQL to fake history. The clause has to be Time Travel.
