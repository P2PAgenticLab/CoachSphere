# Models and the DAG

A model is a SQL file that contains one `select` statement. The file name, without `.sql`, is the model name, and it is the name of the relation dbt creates. `models/staging/stg_customers.sql` becomes a relation named `stg_customers` in the schema your target uses, unless a custom schema config says otherwise.

You do not write `create table` in the file. You write the select. dbt wraps it in the materialization.

```sql
-- models/staging/stg_customers.sql
select
  id as customer_id,
  first_name,
  last_name
from raw.jaffle_shop.customers
```

That hardcoded database name is a teaching scaffold. The next lesson replaces it. What matters here is the shape: rename columns to the names downstream models should see, and stop the raw names from leaking upward.

When you `dbt run`, dbt reads the project and builds a graph, compiles each model, and executes models whose parents are already done. Compiled SQL, with references resolved, lands under `target/compiled/`. The statement dbt actually sends, including the create or merge wrapper, lands under `target/run/`. When a model surprises you, read the run SQL before you blame the warehouse.

The graph is a DAG, a directed acyclic graph. An edge means "this model must exist before that one." Cycles are an error. Folder order is for humans. The DAG is for dbt, and it is built from `ref` and `source`, not from the order of files in a directory.

A config block at the top of a file sets how that one model is built:

```sql
{{ config(materialized='view') }}
```

The default materialization is a view. You will change it on purpose, in the materializations lesson, and not by sprinkling `create table` into the select.

### Try this

Write a staging model named `stg_orders`. The raw columns are `id`, `user_id`, `order_date`, and `status`. The model should expose `order_id`, `customer_id`, `order_date`, and `status`. Do not include a `create table` or `create view` statement. Leave the `from` clause pointing at a raw orders table for now. The next lesson will replace that name with a source.
