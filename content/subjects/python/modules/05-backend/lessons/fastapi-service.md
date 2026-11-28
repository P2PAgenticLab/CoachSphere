# A small FastAPI service

A route is a contract. The path and the method say what the caller is asking. A Pydantic model says what the body must contain. The status code is part of the answer: 200 when you return a row, 201 when you create one, 404 when it is absent, 422 when the body is the wrong shape.

The function that runs SQL stays separate from the route. The route calls it and chooses the status. That split is what lets a test hit the function without HTTP, and another test hit the route with a client. Do not open a database connection inside the route and also inside the query function.

Auth is a dependency, not a copy of the same header check in every function. A missing token is 401. A token for the wrong person is 403. Those are different failures, and the client needs to tell them apart.

Log the path and the status, not the password and not the full row if the row has a secret. When the query returns nothing, return 404. Do not return 200 with an empty body and hope the caller notices.

### Try this

Name the status codes for a found row, a missing row, and a bad body. One sentence on why the SQL function is not the route. Do not paste a secret.
