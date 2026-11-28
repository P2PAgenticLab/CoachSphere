# ref and source

A hardcoded `raw.prod.orders` inside a model breaks as soon as you run the same project in dev. Dev rows live in another database or schema. A pull request should not edit three `from` clauses to get there. dbt gives you two macros instead of a hardcoded name.

`{{ ref('stg_customers') }}` means "the relation built by the model named stg_customers, in whatever database and schema this run is using." It also means "stg_customers is a parent of this model." dbt builds the parent first and fails the child if the parent fails.

`{{ source('app', 'orders') }}` means "the raw table declared under the source named app, table orders." Sources are not built by dbt. Something else loaded them. Declaring them still puts them on the lineage graph, so the graph starts at the load instead of at your first model.

```yaml
version: 2

sources:
  - name: app
    database: raw
    schema: jaffle_shop
    tables:
      - name: customers
        description: One row per customer from the application database.
```

The model then reads the source, and the database name can change per target without a change to the select:

```sql
select
  id as customer_id,
  first_name,
  last_name
from {{ source('app', 'customers') }}
```

You can also attach a freshness check to a source, using a loaded-at column, so dbt can warn when a raw table has gone quiet. Freshness does not load the data. It only tells you the load looks late.

Use `ref` for anything dbt builds. Use `source` for anything dbt must not build. Using `source` for another model's output hides a real dependency, and the DAG will build things in the wrong order.

### Try this

Write a model named `int_orders` that keeps `order_id`, `customer_id`, `order_date`, and `status`. It should read `stg_orders` and `stg_customers` with `ref`, and join them on `customer_id`. Do not hardcode a database or schema name in the `from` clause.
