# Checkpoint: integrations

The onboarding case must read the member from a REST API before anyone can approve. The API uses OAuth. Sometimes it times out.

The approval step cannot be the thing that knows the URL. The read is a data page. The data page's source is Connect REST. The OAuth client is an authentication profile. If the call times out, the case does not continue into approval with an empty member. It waits or stops in a status a person can find.

### Try this

Name the three rule types: the caller, the connector, and the place the OAuth client lives. Then one sentence on what the case does on a timeout. Do not invent the JSON fields.

Review rule for Checkpoint: integrations: write the choice, the reason, and what you will not do. A reviewer should be able to check the answer without opening the product. Repeating the lesson title is not an answer.

Review rule for Checkpoint: integrations: write the choice, the reason, and what you will not do. A reviewer should be able to check the answer without opening the product. Repeating the lesson title is not an answer.
