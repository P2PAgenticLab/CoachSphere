# ETL with pandas and SQL

An ETL job has a grain. One output row is one order, one customer, or one day. Write that sentence before you write the query. Pandas can reshape a frame. SQL should hold the join and the filter that define the grain. If both tools aggregate the same column, you will not know which one double counted.

Land the extract as a table with the source names still visible. The staging query renames and casts. The mart query is the one a report reads. Pandas is a good place to pivot a small lookup or to check a sample. It is a poor place to be the only copy of the warehouse logic.

Keep the SQL in a file the test can run. A notebook that you re-run by hand is not a pipeline. The function that reads the frame should accept the connection or the frame as an argument so the test can pass a tiny fixture instead of the warehouse.

When a row is late, say which key you update. A full reload is honest when the table is small. An incremental load needs the watermark and a test that a replay does not insert the same key twice. Pandas drop_duplicates is not that test unless you name the key columns.

Write the row count you expect next to the query. The test asserts that count on the fixture. A pipeline that only prints the count will be trusted until the number is wrong on a Friday.

### Try this

Write the grain, the SQL that builds it, and the pandas step that must not also aggregate that column.
