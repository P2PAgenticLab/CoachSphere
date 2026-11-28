# Materializations

A materialization is the strategy dbt uses to turn your select into an object in the warehouse. The select stays yours. The create, replace, or merge statement is dbt's.

Four strategies cover almost every model you will write in this course.

A **view** is the default. Each run replaces the view definition. Building it is cheap. Every query that reads the view pays to compute the select again. Use a view for light staging logic that several models share and that is not expensive to recompute.

A **table** rebuilds the whole relation on every run: the select runs, and the previous table is replaced. Use it when the result is read often, the logic is heavier than you want a view to repeat, and the data is small enough to rebuild. Readers see a stored result. You pay for that storage and for a full rebuild each run.

An **incremental** model builds the full select the first time, then on later runs processes only the rows you mark as new or changed. The usual shape is a filter inside `{% if is_incremental() %}` that compares a timestamp to the relation already in the warehouse, which dbt calls `this`. On Snowflake, the default incremental strategy is `merge`. Merge needs a `unique_key` so an incoming row can update the matching stored row instead of inserting a second copy. `append` is the strategy that only inserts, and it will duplicate a row whose business key already exists.

An **ephemeral** model is not a view or a table. dbt inlines it as a CTE in each downstream model. That is useful for a tiny rename you do not want cluttering the database explorer. It is a poor choice for logic that many heavy models all inline, because the warehouse will compute it again inside each of them, and you cannot query it on its own.

Some adapters, including recent Snowflake adapter releases, also support a materialized view as a config value. Treat that as adapter-specific. The four strategies above are the ones you should be able to choose among without looking them up.

Set the choice in the model, not in a worksheet:

```sql
{{ config(materialized='table') }}
```

Pick the materialization from how the data changes and who reads it. A staging model that is a thin rename can stay a view. A mart that ten dashboards query every morning should be a table or an incremental table. Rebuilding a 200 million row fact on every run, as a table, is how a project becomes an overnight incident.

### Try this

Harbor-sized payments are large, and a payment can be updated after it is first loaded. Choose a materialization for `fct_payments`. Name the config value, the unique key you would use, and the column you would use to detect a new or changed row. The column you filter on should be something like `updated_at`, not the payment id.
