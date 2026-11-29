# What dbt is, and what it is not

dbt, the data build tool, is the transformation layer in an ELT workflow. Extract and load still happen somewhere else. A connector, Snowpipe, or an application export lands raw tables in Snowflake. dbt then runs SQL you keep in git, inside the warehouse, and turns those raw tables into models other people can trust.

A dbt project is a folder with a `dbt_project.yml` file and a `models/` directory. Most projects also have `tests/`, `macros/`, `seeds/`, and `snapshots/`. You run it with dbt Core, the open source command line, or with the hosted dbt platform (the product formerly called dbt Cloud). The SQL is the same either way. Scheduling, the browser IDE, and hosted CI are what the platform adds.

dbt is not a database, and it is not an ingestion tool. It does not store your rows. Snowflake does. dbt compiles a model to a `select`, then asks the warehouse to create a view or a table from that select. If the warehouse is unavailable, dbt has nowhere else to run the model.

It is also not a place to keep secrets. Account, user, role, warehouse, database, and schema live in `profiles.yml` on your machine, or in the platform's connection settings. That file stays out of git. The project code stays in git.

The habit dbt is designed to enforce is analytics engineering:

- Models are reviewed and deployed like application code.
- Dependencies are explicit, so a change to a staging model rebuilds the marts that read it.
- Tests and descriptions ship next to the SQL, not in a slide that goes stale the week after the workshop.

Three commands cover almost every day. `dbt run` builds models. `dbt test` runs tests. `dbt build` does both, in dependency order, and is the command most teams put on a pull request. `dbt compile` is the one you use when you want to read the SQL without executing it.

The rest of this module is the small set of ideas behind those commands. A model is a select. `ref` and `source` declare the edges of the graph. A materialization decides which kind of object Snowflake creates. A test defines "wrong." Docs say what one row means.

You do not need to memorize the adapter source to use this well. You do need to stop writing `create table` by hand in a worksheet and then losing the statement in someone's history.

## Worked example

A teammate asks where a trusted `orders` table comes from. The answer is a model, not a worksheet.

```sql
-- models/marts/orders.sql
select
    order_id,
    customer_id,
    ordered_at
from {{ ref('stg_orders') }}
```

`dbt build` compiles that select and asks the warehouse to create the object. The raw load stays outside dbt. The next page is the quiz on this idea.
