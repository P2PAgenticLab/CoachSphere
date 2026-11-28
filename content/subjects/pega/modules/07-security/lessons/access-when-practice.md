# Access When practice

Daily work does not sign in as Administrator. The operator uses an access group that names the roles for that job. A privilege is a specific action. An Access When rule decides whether this operator, on this case, may open it.

If the rule is missing, the layout is not the place to hide the button with a script. The button consults the Access When rule. Say the condition in the business's words: the worker may open a case in their department, and may not open a case outside it.

Test both sides. Sign in as the worker who should pass, and as the worker who should be refused. Administrator passing both tests does not count. Record the access group, the privilege, and the refusal the second worker sees.

Do not copy a privilege from a platform role you do not own. Add the privilege to the role your team ships, in the ruleset your team owns.

### Try this

Name the access group for daily work and the Access When condition. Say which operator you expect the rule to refuse.
