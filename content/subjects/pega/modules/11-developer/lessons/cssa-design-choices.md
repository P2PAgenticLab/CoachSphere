# CSSA design choices

A senior system architect is past the first case. The senior exam asks you to design: which rule type holds a policy, how a connector fails, and what you will not write. The first case still has to exist. Design without a case to point at is a guess.

A changeable policy belongs in a decision or a when rule, not in a long activity. A read of another system belongs on a data page whose source is the connector, with the secret in an authentication profile. A timeout does not continue the happy path with an empty payload. The case waits or stops in a status a person can find.

Reports use the class and the status the life cycle writes. An insight does not invent a second filter. Access rules still apply when the report runs as the worker. Testing only as an unrestricted operator hides the rows that worker must not see.

The design answer names the choice, the reason, and what you will not do. A reviewer who missed the meeting should still be able to check it. Question numbers are not a design.

### Try this

Name where a changeable policy lives and what the case does on a timeout. Do not list question numbers.
