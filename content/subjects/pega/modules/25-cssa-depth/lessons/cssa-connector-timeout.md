# The contract of a connector

A connector has a request, the response fields the case keeps, and a timeout. A connector that only names the other system is not a design yet. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The timeout is a number the business gave you, or an assumption you wrote down with an owner. Filling thirty seconds because the field was empty is not a design. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A failure is a case state: retry, a queue, or a stop. Pick one and name who is told. A spinner with no state is how the case disappears. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Keep the response fields the next step uses. Copying the whole payload into the case stores data you did not need and makes the next change expensive. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

When the connector fails, the case note names the system and the timeout. It does not include the credential. The credential stays in the setting. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Use https://academy.pega.com/mission/senior-system-architect/v4 for vocabulary, then close it and write the check from the note in front of you.

### Try this

Name the timeout, whether it is given or assumed, and the case state on failure.
