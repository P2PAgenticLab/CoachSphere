# Decision table practice

A decision table is where a changeable policy lives. Each row is a condition the business can read. Each result is the answer that row returns. If the discount, the routing, or the approval limit can change without a developer, it does not belong in an activity.

Start from the question the case is asking. "Which discount applies?" is a decision. "Create the child case" is a process step. Do not mix them. The table answers the question. The flow calls the table and uses the result.

Name the columns in the business's words. A column called "segment" is better than a property path only a developer knows. The otherwise row is the answer when no row matches. Leave it explicit. An empty otherwise looks like a success and sends the case down the wrong path.

Trace one row with numbers you can say out loud. A cart of 40 and a segment of gold returns 10 percent. A cart of 40 and a segment of standard returns 0. Write both rows before you add a third. If you cannot point at the row that fired, the table is not ready.

### Try this

Write two rows for a discount and the otherwise result. Say which question the table answers, and what you will not put in an activity.
