# Enterprise reporting

An LSA does not start a report from the chart. The report has a grain: one row per case, one row per assignment, one row per payment. If the grain is wrong, the sum is wrong, and no filter will repair it. Say the grain before you pick columns.

Properties that a report filters or groups must be optimized for reporting. An unexposed property makes the report scan the blob. That can be acceptable for a one-time question and is a design defect for a dashboard that runs all day. Expose the property, then build the report on the exposed column.

A report definition is the query. An insight is a presentation of a report a user can explore. Do not create a new report definition for every slight change of filter if one definition with parameters will do. Parameters keep one query and many questions. A copied report definition is the reporting version of a copied rule.

When several insights need the same rows, put the query behind a data page if the data is reference data or a list the case will read again. The report definition remains the source of the columns. The data page is how the application reuses the read. Do not let every section run its own report against the same table with a different name.

Security still applies. A report that ignores the access group can show another business line's cases. The report should run as the operator, with the same access, not as a privileged requestor that sees everything. An LSA review asks who can open the insight and whether the rows respect that person's cases.

Document the grain in the report's description. A unique or a count check in a test case, or a traced run with a known case, is how you show the number is the number you meant. A chart without that check is a picture.

### Try this

Write the grain of one enterprise report and name the property you would expose before the dashboard reads it every day.
