# Data pages and the case data model

The case holds the facts of the work: who asked, what they asked for, what was decided. Reference data is everything else: a customer record, a product list, an office address. Those facts already live in a system of record. Copying them into every case makes the case stale the day the customer moves.

A data page is a named, cached page of data. You do not new it up in an activity as a side project. You declare the page, the scope, and the source. Scope is who shares the cache. Thread scope is this request's work. Requestor scope is this operator's session. Node scope is every request on that server, which is right for a list that changes rarely and wrong for one operator's cart.

The source is how the page is filled: a data transform for data you already have, a connector for another system, a report definition for rows in Pega, or a savable data page when the point is to create or update a record. Refresh strategy says when the cache is too old. A node-scoped page of branch addresses can live for hours. A page of this customer's balance cannot.

Savable data pages are how Constellation-era applications read and write data types without a hand-rolled activity per screen. The case references the data. It does not become the database of record for the customer.

Clipboard pages still exist. The clipboard is the runtime view of pages in memory, and the tracer plus the clipboard are how you see what a data page actually returned. If a screen is blank, you look at the page name, the scope, and the source before you add another property to the case.

The design sentence: the case stores the work. Data pages borrow or save reference data, at a scope that matches how often the data changes and who may see it.
