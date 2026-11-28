# Incremental models and late facts

A full refresh rebuilds every row the select returns. That is honest and expensive. An incremental model is the choice you make when yesterday's rows did not change and you do not want to pay for them again. The model needs a rule for which rows are new. A timestamp, a key, or a stream of changes. Without that rule, incremental is just a table you forgot to refresh.

Late facts are the hard part. An order that was loaded as pending can arrive again as paid. If the incremental filter only inserts keys it has never seen, the paid update is dropped on the floor. The merge has to match on the key and replace the row you already stored. Insert-only is for events that never change. Orders change.

State the unique key in config. A merge with no key is a hope. Two rows with the same order id and different statuses will both sit in the mart, and the dashboard will double the revenue or show the old status. The unique test still matters. Incremental does not excuse a duplicate.

A full refresh remains the escape hatch. When the logic changes, or the late-arriving window was wrong, rebuild. Do it on purpose, in a window when consumers can wait. Do not full-refresh every hour and call it incremental.

Watch the filter. A filter on a timestamp in the source that ignores the timezone, or that compares a date to a timestamp, will skip a day or reread the whole table. The first run, with an empty target, should build everything. The next run should add or replace. If the second run is as expensive as the first, the filter is not doing its job.

### Try this

Name the key an incremental orders model merges on, and what a late status change must do to the row already stored.
