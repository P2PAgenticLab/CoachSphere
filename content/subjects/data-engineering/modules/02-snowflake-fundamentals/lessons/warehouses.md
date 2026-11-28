# Warehouses

Snowflake splits the platform into three layers. Storage holds the data, in compressed micro-partitions, and is billed for the bytes you keep. Compute is a virtual warehouse: a cluster of machines that runs queries, billed in credits while it is resumed. Cloud services is the layer that handles login, metadata, optimization, and query compilation. Cloud services usage is billed only when it exceeds a daily allowance tied to your compute, so the line item people actually manage is the warehouse.

A warehouse is not a database. It does not contain your tables. Any warehouse can query any database your role can see, because storage is shared. Two analysts who run the same select on different warehouses read the same tables and spend credits on different clusters.

Warehouse sizes use t-shirt names. X-Small consumes 1 credit per hour, Small 2, Medium 4, Large 8, and each step up doubles again. A bigger warehouse does not store more rows. It gives a single query more machines, which helps a heavy scan or a heavy transform and does nothing for a query that is already waiting on one tiny lookup.

Credits are billed per second, with a 60-second minimum each time a warehouse resumes. That minimum is why a warehouse that suspends and resumes every minute can cost more than one that stays up during a busy hour. Auto-suspend should match the workload. A warehouse used in bursts can suspend after a minute or two. A warehouse serving a dashboard that refreshes constantly can stay up, because the resume minimum would dominate.

Auto-resume means the next query starts the warehouse if your role has the privilege to do so. That is convenient, and it is also how an unattended workbook runs up a bill on a Saturday. Privileges and suspend settings are part of the design, not an afterthought.

Give different work different warehouses. Loading, dbt transforms, and BI tools queue when they share one cluster. A long merge blocks a dashboard, and a dashboard spike keeps the transform warehouse from suspending. Separate warehouses can also be different sizes: a Large for the nightly dbt build, an X-Small for ad hoc analyst SQL.

On Enterprise edition and above, a multi-cluster warehouse adds machines sideways for concurrency. Set a minimum and maximum cluster count. Extra clusters help many queries at once. They do not make one query faster. That is still what a larger size is for.

dbt's connection names a warehouse in the profile. The models do not. Changing the size for a backfill should be a warehouse change, or a profile change, not an edit to every select.
