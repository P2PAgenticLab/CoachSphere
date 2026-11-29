# Python backend final

The Python backend final is one route. You handle a known id, a missing id, and a body that fails the schema. Each one has a status and a body the test asserts. You do not print the result and you do not read a real database. The test passes a fake row or no row.

The known id returns 200 and the field you promised. The missing id returns 404 and does not invent a record. The bad body returns 422 and names the field. Three asserts, three results.

No secret in the 422 body. If the test input contains a password string, the response must not echo it. That assert is part of the final.

The handler function takes the id and the body as arguments so the test does not start a server. A test that needs a network is a later check, not this final.

Explain the route in two sentences: what 200 means, and which input you refuse to save. Write the check down before you add a second route, a second revision, or a second sentence of explanation. The first check is the one a reviewer can rerun tomorrow morning without asking you what you meant.

### Try this

Write the three statuses and the assert that a password string is not echoed.
