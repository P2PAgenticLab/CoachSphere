# Loading data

dbt starts after the rows exist. Getting a file into a raw table is a Snowflake job, and the objects involved are a stage, a file format, and `COPY INTO`.

A stage is a pointer to files. An internal stage lives in Snowflake. An external stage points at a bucket in S3, GCS, or Azure, usually through a storage integration rather than a long-lived key pasted into the worksheet. A file format describes how to parse those files: CSV, JSON, Parquet, Avro, or ORC, plus the options that actually matter, such as a delimiter, a header row, or compression.

```sql
create or replace file format raw.landing.csv_format
  type = csv
  field_delimiter = ','
  skip_header = 1
  empty_field_as_null = true;
```

`COPY INTO` reads a stage with a file format and writes rows to a table. Load into a raw table. Do not load straight into a mart. The mart is a model, and a model should be able to rebuild from raw. If the only copy of the file's contents is the mart, a bad transform has nothing to rebuild from.

```sql
copy into raw.landing.orders
from @raw.landing.orders_stage
file_format = (format_name = raw.landing.csv_format)
on_error = 'abort_statement';
```

`on_error = 'abort_statement'` fails the load when a row cannot be parsed. `continue` skips bad rows and will quietly drop them if nobody reads the load history. Prefer abort until you have a reason, and a place, to quarantine rejects.

Local files reach an internal stage with `PUT`, which is a client command run from SnowSQL or a driver, not a statement you run in the same way as `COPY`. The pattern is PUT the file to the stage, then COPY into the raw table. For a bucket that Snowflake can see, skip PUT and point an external stage at the prefix.

Semi-structured files often land in a `VARIANT` column. You can query fields with colon notation later, and a staging model is the right place to cast those fields into typed columns. Leaving `VARIANT` in a mart pushes that parsing into every dashboard.

Snowpipe runs `COPY` continuously for new files, in small batches, using cloud notifications or a REST call. It is still a copy into a raw table. It is not a transform. dbt still builds the models after the pipe has landed the rows. A task and a stream can also drive incremental processing inside Snowflake. That is a different tool, and you should not invent a task that duplicates a dbt model you already have.

Check a load before you point dbt at it. `COPY` returns a result with rows parsed and rows loaded, and `information_schema.copy_history` keeps the recent history. A file that loaded zero rows because of a header mismatch is a successful statement and an empty table. Look at the count.

### Try this

List the steps, in order, to load a CSV of payments from a cloud bucket into `raw.landing.payments`. Name the file format, the stage, the copy, and the schema you refuse to load into.
