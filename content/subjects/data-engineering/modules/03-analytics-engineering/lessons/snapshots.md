# Snapshots and slowly changing dimensions

A normal model shows the row as it is now. A snapshot keeps the row as it was, with a valid-from and a valid-to, so you can say what the customer address was on the day of the order. That is a slowly changing dimension. It is not a backup, and it is not time travel. You choose the columns that define a change.

dbt snapshots compare today's source to the rows they already stored. A check on a column list, or a timestamp the source updates, tells the snapshot that a new version is needed. If you check every column, a load-time watermark that changes every run will close and open a version every day even when the address did not change. Check the attributes you mean.

The unique key is the entity, not the version. A customer id snapshots into many versions. If you include the updated-at in the key, every change looks like a new customer and the history never closes. The mart that needs the address at order time joins to the version whose window contains the order timestamp. Joining only to the current version answers a different question: where do they live now.

A snapshot is the wrong tool when you only need the latest row. It costs storage and a more careful join. It is also the wrong tool for a fact that is already an event. An order status history that the source emits as new rows is a fact table, not a snapshot you invent. Use a snapshot when the source overwrites the row and you still need yesterday.

Document the grain as one row per entity per version. Test that open versions do not overlap for the same key. Two open rows for one customer means the snapshot logic is wrong, and every historical join will double.

### Try this

Name the column that means the entity changed, and the join a mart uses when it needs the address on the order date rather than the address today.
