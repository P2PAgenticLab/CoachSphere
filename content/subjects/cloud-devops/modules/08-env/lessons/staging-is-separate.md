# Staging is not production

Staging and production are different projects or different services. A flag on one service is not an environment split if a bad flag value ships to everyone. The split is a boundary you can point at. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Staging data is not a copy of production secrets. Use a fixture. If you must copy rows, write what you removed, including tokens and personal data, before the copy is used. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The deploy to production is a separate job from the deploy to staging. Promoting is a choice. The same button for both means a staging experiment can become production by habit. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

List the config that differs: the database, the secret name, and who can read the logs. Everything else should match, so a staging pass means the same code will boot in production. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Say what staging is allowed to break. A staging service that pages the production on-call at night is not staging. It is a second production with a confusing name. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Name the boundary, one config that differs, and what you remove before any data copy.
