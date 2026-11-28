# FastAPI, pandas, and a small agent

Applied Python is three tools you will actually ship.

FastAPI turns a function into an HTTP route. The path and the method are the contract. A Pydantic model is the body. The status code is part of the answer: 200 for a read, 201 for a create, 404 when the row is absent, 422 when the body is the wrong shape. A dependency is how you share a database session or an auth check without copying it into every route. You test the route with a client, not by starting a speech about the framework.

pandas is a table in memory. The grain still matters. A row is one attempt, or one learner, or one day, and you say which before you group. groupby without a grain is how a mean of means lies. Read a CSV with an explicit dtype for ids so a membership number does not become an integer and lose a leading zero. A notebook is a fine place to explore. The transformation you keep belongs in a function with a test, the same as any other Python.

An LLM call is I/O. You await it or you call a client, and you store the prompt with the answer when the answer matters. An agent is that call plus tools. A tool has a name, a schema, and a side effect you can explain. The loop needs a stop: a maximum number of steps, or a tool that says it is done. A demo that calls the model once and prints the text is not an agent. A loop that can run forever is not a design.

None of these three require a key to study. A FastAPI route can return a fixed score. A pandas frame can be three rows you typed. A fake model can return a canned sentence so the stop and the log exist before you pay for a real one. Demo mode is that fake. The shape of the code stays when a key arrives.

The applied bar: one route with a status code, one frame with a stated grain, one model call with a stop and a log.
