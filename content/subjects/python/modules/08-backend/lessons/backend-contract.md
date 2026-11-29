# A response contract

A backend contract is the status and the body for one route. 200 with the record, 404 when the id is unknown, 422 when the body fails the schema. The test calls the function or the client and asserts those. A log line is not the contract.

The schema rejects the bad body before the handler writes anything. A missing required field does not become a half-saved row. Say which field is required and what status you return.

Do not return a secret or a stack in the error body. The body names the field. The stack stays on the server. The test asserts the field name is present and the secret string is absent.

One route, one test file section. Mixing three routes in one assert makes the failure ambiguous. The name of the test is the status you expect.

The final form of this lesson is the same shape: status, body, and the case you refuse. Write the check down before you add a second route, a second revision, or a second sentence of explanation. The first check is the one a reviewer can rerun tomorrow morning without asking you what you meant.

### Try this

Name the status for a missing id and the field a bad body must mention.
