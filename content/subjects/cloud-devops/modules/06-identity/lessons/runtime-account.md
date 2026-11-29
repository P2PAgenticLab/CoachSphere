# The account the service runs as

The service runs as an account you can name. It is not the deployer's account and it is not a shared owner account. Write the name in the release note next to the digest. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The account can read the secret it needs and reach the database it needs. A permission you cannot tie to one of those jobs comes off. Write one permission you refused to add. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The deployer can create a revision. The runtime account cannot. If the service account can deploy, a bug in the service can ship the next revision. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Staging uses a different account from production. A shared account means a staging experiment can read the production secret. That is not an environment split. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

When you rotate the account, the old key stops, and you say the revision that started using the new key. A rotation with no revision is a story, not a change. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Name the account, one permission you refused, and the revision that would pick up a rotation.
