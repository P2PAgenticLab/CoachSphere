# Data with pandas

A DataFrame is a table with a grain. Before you group or join, say what one row means. One row per order is not one row per customer. If you sum revenue on the wrong grain, the number is larger than the business and the test will not save you unless you wrote the grain down.

Read the file with an explicit list of columns. Do not keep a password column because it arrived in the extract. A missing amount is missing. Do not fill it with zero and then call the total complete. Zero is a real amount. Missing is a row you have not explained.

A useful check is small. Load three rows you can say out loud, group by the column you mean, and assert the total. Print is not the check. The assert is.

Keep the transformation in a function that takes the frame and returns a frame. The notebook can call it. The test can call it with the three rows. If the only way to run it is to execute the notebook by hand, it is not ready for someone else.

### Try this

Name the grain, the column you will not keep, and the assert you will write for three rows.
