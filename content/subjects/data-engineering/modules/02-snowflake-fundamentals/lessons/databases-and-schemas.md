# Databases, schemas, and objects

Storage in Snowflake is organized as an account, then a database, then a schema, then objects. A fully qualified table name has three parts: `analytics.marts.orders` is the table `orders` in the schema `marts` in the database `analytics`.

A database is a container for schemas. A schema is a container for the objects you actually query and load: tables, views, stages, file formats, sequences, procedures, tasks, and streams. A warehouse is not in this list. You can `use database analytics` and `use schema marts` so unqualified names resolve there, and you should still write the three-part name in any script another person will run. Session state is a poor place to hide a dependency.

`INFORMATION_SCHEMA` in each database describes the objects your role can see: tables, columns, and views over account usage. It is the first place to look when a name you expected is missing. A missing name is often a privilege, not a missing table. Snowflake will hide an object your role cannot use.

dbt's profile chooses a target database and schema. Every model lands there unless the project sets a custom schema. A common layout is one database per environment (`analytics_dev`, `analytics_prod`) and schemas that match layers (`staging`, `marts`). Another layout, closer to how many accounts already work, keeps a `raw` database that dbt only reads, and an `analytics` database that dbt writes. Sources point at `raw`. Models write to `analytics`. The dbt code does not contain the environment name if the profile does.

Custom schemas in dbt are concatenated with the target schema by default, which surprises people moving from a worksheet where they typed the schema themselves. If you need the schema name to be exactly `marts`, set the custom schema behavior in the project on purpose and document it. Do not "fix" it by hardcoding `analytics_prod.marts` inside a model. That undoes `ref`.

Stages and file formats belong in this same hierarchy. A stage named `raw.landing.orders_stage` is an object in a schema, not a folder floating next to the account. The next lessons use that name when they load files and when they grant a role the right to use it.

Temporary tables last for a session. Transient tables persist but skip fail-safe. Permanent tables are the default and the ones you want for a mart you must be able to restore. Those storage classes matter again in the time travel lesson. For naming, the rule is smaller: raw data and modeled data do not share a schema, because a grant on a schema should not hand someone both.
