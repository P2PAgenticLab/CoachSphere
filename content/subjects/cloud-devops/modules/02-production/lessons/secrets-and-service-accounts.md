# Secrets and service accounts

The Cloud Run service runs as a service account. That account is the identity for the database, the queue, and the secret store. Give it the roles for those calls and nothing else. A deploy that uses a project owner account will work and will also be able to do every other thing in the project. That is not a runtime identity.

A secret does not belong in the image, the repository, or a plain environment variable you copied from a laptop. Mount it from the secret store, or inject it as an environment variable that the platform fills at instance start. The revision records the secret's name and version. Rotating the secret is a new version and, when the revision pins a version, a new revision.

Separate the account that deploys from the account that serves. The deployer can create revisions. The runtime account can read the secret and reach the database. If they are the same account, a bug in the service is a bug with deploy rights.

Log the secret's name, never its value. A startup failure that prints the connection string into the log has published the secret. The check is the same as a code review: search the log sample for the value before you call the deploy done.

Local development can use a stand-in. Production uses the mounted secret. A flag that falls back to a default password when the secret is missing will boot in production with that password. Fail startup when the secret is absent.

### Try this

Name the runtime service account, the secret version it reads, and the role you will not grant it.
