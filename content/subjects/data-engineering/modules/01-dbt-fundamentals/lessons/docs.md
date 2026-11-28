# Documentation

A model without a description forces the next reader to infer the grain from the SQL. Sometimes they infer wrong, and a dashboard quietly double-counts for a month. dbt keeps descriptions in the project so they are reviewed with the code.

The usual place is the same YAML file as the tests:

```yaml
models:
  - name: stg_orders
    description: One row per order. Amounts are in the currency stored on the order, not converted.
    columns:
      - name: order_id
        description: Primary key. Renamed from the application id.
      - name: customer_id
        description: Foreign key to stg_customers. Renamed from user_id.
```

Write the grain in the model description: what one row represents, and any caveat a careful reader would hate to discover later. "Orders" is not a grain. "One row per order, excluding cancelled checkouts" is.

For a description you will reuse, or one that needs more than a line, a doc block lives in a markdown file under `models/`:

```markdown
{% docs order_status %}
Lifecycle value copied from the application.
Known values are placed, shipped, and returned.
{% enddocs %}
```

Reference it from YAML as `{{ doc('order_status') }}`. The block is versioned with the project, so a status list that changes is a pull request, not a wiki edit nobody reviews.

`dbt docs generate` builds two artifacts. The manifest describes the project: models, parents, tests, and descriptions. The catalog describes what the warehouse currently has: column types and, when the warehouse provides them, row counts. `dbt docs serve` turns those artifacts into the browser site whose graph is the same DAG `ref` and `source` already defined. If the graph looks wrong, the YAML is not the first place to look. The refs are.

Snowflake can store a comment on a table and on a column. dbt can push your descriptions there with `persist_docs`, so a person querying in a worksheet sees the same grain the docs site shows. Turn it on in `dbt_project.yml` for the models that analysts actually open. It does not replace the docs site. It copies the text you already wrote.

Docs do not make a model correct. A description that says "one row per customer" on a table that is one row per customer per day is worse than silence, because it adds confidence. When the grain changes, change the description in the same pull request as the SQL.

The lineage page is also how you answer "who breaks if I change this staging model?" before you change it. Read the children, then read their descriptions, then change the SQL.
