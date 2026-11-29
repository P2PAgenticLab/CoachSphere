# FastAPI capstone starter

The Python capstone is a function your service can call, not a tour of the framework. Start with the return value. A route that only prints is a script. The caller, and the test, need the value back. Write the function first, with a name a teammate can import, then hang the route on it.

Handle the empty case before the happy path. An empty list is not a missing score, and a missing field is not zero. Say which one your function returns. The test asserts that result. If the only check is that the process did not raise, the capstone is not done.

The FastAPI route is a thin wrapper. It reads the body, calls the function, and returns the function's result with a status you chose on purpose. Do not hide the decision in a middleware you cannot name. Validation belongs on the model that parses the body, so a bad payload is a 422 before your function runs.

Keep the secret out of the route. A database password is configuration, not a default argument. The test does not need a live database if the function takes the rows as an argument. That is the point of the starter: you can show the return, the empty case, and the assertion without standing up a warehouse.

When you submit the capstone, the write-up should contain the function, the assertion, and the empty or missing case in words. A link to the repo is welcome. The rubric still reads the text.

### Try this

Write a function that returns a total, say what an empty list returns, and name the assertion that locks that behavior.
