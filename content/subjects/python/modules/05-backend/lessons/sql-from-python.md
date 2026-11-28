# SQL you already know, called from Python

You can write a join. The new skill is calling that join from a Python function without changing its meaning. The SQL stays the source of the grain. One row in the result is one order, or one learner, and you say which before the function returns.

Use a parameter for every value that came from a request. Do not format the user id into the SQL string. A placeholder keeps the statement the same shape you would run in a worksheet. The Python function's job is to open the connection, run that statement, and return rows the caller can test.

Close the connection when the call ends, including when the database raises. A with block, or the library's context manager, does that. Catch the error you expect, such as a missing table in a test, and let unexpected errors surface.

Do not reimplement the join in a Python loop over two full tables. If the warehouse or the database can do the join, it should. Python is the caller. Your Oracle SQL still decides which rows belong together.

Return a list of dictionaries or a small typed object, not a printed table. The next lesson will put that list behind an HTTP route. Tests can call the function with a fake cursor and assert the parameter and the row count.
