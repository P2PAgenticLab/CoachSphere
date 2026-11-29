# Scope a data page

A data page has a scope. Node, requestor, or thread is a choice about who shares the data and how long it lives. Pick it because of the data, not because it was the default in the wizard.

Freshness is a time or an event. A page that caches a price for a day is wrong if the price changes every hour. Say the refresh in the same sentence as the page name.

A miss is a result. No rows, a timeout, or a not-authorized are different. Returning an empty page for all three teaches the case to continue when it should stop.

Parameters are the key. A page keyed by customer id does not silently reuse another customer's rows. The test uses two ids and checks they do not mix.

Do not put a secret in the page's clipboard for a user who should not see it. The scope and the rule that loads it are the security boundary, not a hidden property.

Vocabulary check: https://academy.pega.com/mission/system-architect/v5.

### Try this

Name the scope, the refresh, and what a timeout returns.
