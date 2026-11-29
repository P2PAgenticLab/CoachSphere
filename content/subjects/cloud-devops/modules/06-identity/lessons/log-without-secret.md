# A log that does not contain the secret

A log line has the request id and the status. It does not have the secret and it does not have the full request body. You can say that in one sentence, and the sentence is the policy. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The test is a fixture value you deliberately know. Search the last hour of logs for that value. Zero hits is a pass. One hit is a failed release, even if the feature works. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

An error message names the field that was missing. It does not echo the value the user sent. Echoing the value is how the secret arrives in the log. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A debug flag that prints the body is off in production. If the flag can be turned on by an environment variable someone copies from staging, the flag is part of the threat. Say how production keeps it off. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Review the search in the same change as the logging code. A search you plan to run later is not a result. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Name the fixture you would search for, and the field an error message may name.
