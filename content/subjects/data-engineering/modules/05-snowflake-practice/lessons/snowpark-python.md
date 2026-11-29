# Snowpark Python on a known warehouse

Snowpark is Python that runs where the data is. The session names the warehouse, the database, and the role. A script that connects and then hopes the defaults are right will run as whoever last set the session, on whatever warehouse they left running. Write the sentence a reviewer can check tomorrow without asking what you meant.

The role can read the tables the function needs and nothing you can avoid. A role that can also drop the production schema is not a Snowpark role. Split the loader, the transformer, and the reader. Say which one this function uses. Write the sentence a reviewer can check tomorrow without asking what you meant.

A Snowpark function returns a value or a dataframe the next step reads. Printing the rows to the log is not the result. The test asserts the count or the key, the same way a local pytest would, against a fixture schema rather than production. Write the sentence a reviewer can check tomorrow without asking what you meant.

Packages you import have to be available in the warehouse runtime. A laptop-only library that is not on the Snowflake channel will fail at the call, not at the import you tried locally. Name the package and the channel, or do not import it. Write the sentence a reviewer can check tomorrow without asking what you meant.

Cost still applies. Snowpark does not make the warehouse free. The function should finish and the warehouse should suspend. A session you leave open is the same night shift as a SQL worksheet you forget. Write the sentence a reviewer can check tomorrow without asking what you meant.

### Try this

Name the warehouse, the role, and the value the function returns.
