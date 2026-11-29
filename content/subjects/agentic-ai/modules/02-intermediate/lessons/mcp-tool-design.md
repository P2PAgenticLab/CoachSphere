# MCP and tool design

A tool the model can call is a function you would trust a new teammate to run. Name it for the job, not for the vendor. The arguments are a schema: required fields, types, and the values you will reject. If the schema says a case id is a string of a fixed shape, the server rejects anything else before the tool runs.

The model proposes a call. Your process checks the schema, the permission, and the budget, then runs the tool. The model does not open the socket itself. Model Context Protocol is one way to publish that boundary: the server lists tools, the client calls one, and the result comes back as data. The protocol does not make a dangerous tool safe. The permission does.

Return a small result. Include the id you wrote, the status, and the error you want the model to see. Do not return a secret, a stack trace, or a row the caller is not allowed to read. A tool that returns too much teaches the model to ask for more.

Write the failure in the result, not only in a log the model cannot see. A timeout, a denied permission, and a missing record are different results. If they all look like an empty object, the model will guess. Guessing is how a tool call becomes a second, wider call.

Keep the tool list short. A desk of forty tools is a menu the model will misread. Start with the calls a person would make on the first day, and add a tool when a fixture shows the model needed it and was refused.

### Try this

Name one tool, the argument you will reject, and the result you will return on a denied permission.
