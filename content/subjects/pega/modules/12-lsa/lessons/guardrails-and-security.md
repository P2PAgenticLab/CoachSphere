# Guardrails and security

An access group is the package an operator wears: the application, the portal, and the roles. A role collects privileges. A privilege is the specific action, such as opening a case type or running a report. Grant the privilege to the role, put the role on the access group, and assign the access group to the operator. Granting a privilege directly on a person does not survive the next person who joins the team.

The production access group is not the administrator access group. Builders use a development access group. Workers use the access group for their portal and their cases. An LSA review that finds workers in the administrator access group is a finding, not a shortcut. The same review asks whether a report or a flow action checks the privilege or only hides the button. Hiding a button is not security. The action itself must refuse the operator who lacks the privilege.

Guardrail warnings are the platform's comments on the design. A warning on a custom activity, a heavy join, or a rule that bypasses a standard pattern is asking whether the reuse or the security was considered. Warnings are not a score to game by suppressing them. Read the warning, fix the rule, or record why this one is accepted. A clean guardrail score with a suppressed warning is not a clean design.

Application quality includes the guardrails, the test cases that cover the happy path and one refusal, and the security checklist: who can create a case, who can see another line's cases, and which ruleset a production operator can edit. A production operator should not edit rules. Check-out belongs to the builder access group.

Document the access group in the design note the way you document the layer. "Workers in claims use the claims access group. They can open a claim and cannot edit rules." That sentence is the security design. Everything else is how you implement it.

### Try this

Name the access group a worker should wear and one action that must check a privilege even if the button is hidden.
