# Tests

A dbt test is a query that defines a wrong row. The test passes when that query returns nothing. It fails when it returns one or more rows, and `dbt build` will stop a downstream model that depends on a failed test if you run tests in the same build.

There are two kinds you will write constantly.

**Generic tests** are declared in YAML next to a model or a source. dbt ships four that cover a surprising amount of warehouse pain: `unique`, `not_null`, `accepted_values`, and `relationships`. `relationships` checks that a key in this model exists in a parent model, which is the foreign-key idea expressed as a test rather than as a database constraint.

```yaml
models:
  - name: stg_customers
    columns:
      - name: customer_id
        tests:
          - unique
          - not_null
```

**Singular tests** are SQL files in `tests/`. You write the select that returns the bad rows. There is no assertion function. Zero rows means pass.

```sql
-- tests/assert_stg_customers_have_names.sql
select customer_id
from {{ ref('stg_customers') }}
where first_name is null
  and last_name is null
```

Use a singular test when the rule does not fit a single column, such as "a completed order must have a positive amount" or "a subscription cannot have an end date before its start." Use a generic test when the rule is "this column is unique" or "this column is never null." You will write both in the same project.

Severity defaults to error, which fails the run. Set `severity: warn` when you want a signal without blocking, for example a freshness warning you are not ready to page on. Do that on purpose. A project where every test warns is a project with no tests.

Packages such as dbt_utils add more generic tests, including a test that several columns together are unique. Install them with `packages.yml` and `dbt deps`. You do not need a package to start. `unique` and `not_null` on every key will catch more defects than a large package you have not read.

dbt 1.8 and later also have unit tests, which feed fixture rows into a model and check the output without hitting production data. They are worth knowing about. They do not replace the data tests above, which look at the rows actually in the warehouse.

### Try this

Write a singular test that returns `order_id` from `stg_orders` when `customer_id` is null. The file should live under `tests/`, use `ref`, and return only the failing rows. Do not add a `count(*)` wrapper. An empty result is the pass.
