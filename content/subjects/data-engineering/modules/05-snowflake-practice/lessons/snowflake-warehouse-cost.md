# What a Snowflake warehouse costs

A Snowflake warehouse is a bill. The size is the rate. The time it stays on is the other half. A job that finishes in a minute and leaves an X-Large warehouse running until the next day is not a performance win. It is an unpaid night shift. Write the sentence a reviewer can check tomorrow without asking what you meant.

Auto-suspend is part of the design, not a checkbox you discover later. Say the number of seconds. Sixty seconds after the model finishes is a different bill from sixty minutes. If you cannot say the number, the warehouse is not done. Write the sentence a reviewer can check tomorrow without asking what you meant.

Name which job may resume it. A dashboard, a dbt run, and a one-off notebook should not all wake the same warehouse. The notebook can wait, or it can have a smaller warehouse that suspends immediately. Write the sentence a reviewer can check tomorrow without asking what you meant.

Credits are the unit you report. 'It was fast' is not a cost note. Write the size, the suspend, and the job. A reviewer can then ask whether the size was needed for that job or copied from a busier one. Write the sentence a reviewer can check tomorrow without asking what you meant.

Do not resize in the middle of a load to look busy. Finish the statement, then change the warehouse, then say what the next run should use. A resize during a statement does not rewind the credits you already spent. Write the sentence a reviewer can check tomorrow without asking what you meant.

### Try this

Name the warehouse size, the suspend seconds, and the one job allowed to wake it.
