# Staging, intermediate, and marts

A raw table is what the load wrote. Its column names, its duplicates, and its late files are the source system's problem until you decide otherwise. Staging is the first model that is yours. It renames, casts, and drops columns you will not use. It does not compute a metric. If a dashboard reads staging, the boundary has already failed.

Intermediate models are where joins and business rules live when more than one mart needs them. A join that appears in three marts belongs here once. An intermediate model is not a place to hide a metric that finance has not agreed. If you cannot say the grain of the intermediate result, it is not ready.

A mart is a table a person or a dashboard is allowed to read. Its grain is one sentence: one row per order, one row per customer per day. The mart does not select from raw. It selects from staging or intermediate models, so a renamed column happens in one file. A mart that reaches back to raw will break when the load renames a field, and every dashboard will break with it.

Keep the folders honest. staging, intermediate, and marts are promises, not decoration. A pull request that adds a metric in staging is a request for changes. A pull request that copies the same join into two marts is the same. The DAG should read from left to right: source, staging, intermediate, mart.

Tests sit on the promise. Staging tests the key and the not-null cast. The mart tests the grain. A unique test on the mart key is how you notice a join that fanned out. Docs say the grain in the first sentence so a reviewer does not have to infer it from the select.

### Try this

Write the one-sentence grain of a mart you would let finance read, and name the staging model that is the only place a raw column is renamed.
