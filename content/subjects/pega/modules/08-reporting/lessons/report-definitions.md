# Report definitions and insights

A report definition is a query. It has a class it applies to, columns, filters, and sometimes summaries. The class is the design decision. A report on work items runs on the work class. A report on customers runs on the customer data class. A report on the wrong class is not a filter problem. It is empty or, worse, it mixes two grains.

Filters should use the status and properties you set on purpose in the life cycle. If you never set Pending-Approval, you cannot report on it. This is why the case module treated status as a label and not as a decoration.

Summaries count or sum. The moment you summarize, you must still know the grain of the row underneath. A count of cases is not a count of assignments. Those are different classes.

Constellation insights present report results in the portal the business already uses. An insight is not a second query language. If the report definition is wrong, the insight is wrong. Fix the report.

Joins and subreports exist and they are how you pull a property from a related class. Every join is a chance to duplicate rows. If the count jumped, look at the join before you look at the business.

Large work tables need filters that can use indexes: a date range, a status, an owner. An unfiltered report on all work, opened from a portal home, is how a Monday morning slows the node. The report that a manager runs every hour should say, in the filter, which rows it is willing to read.

Security still applies. A report does not get to ignore access when rules. If a worker should only see their region, the report runs as that worker and the access when rule still filters the rows. Testing a report as Administrator and shipping it is the same mistake as testing the case as Administrator.
