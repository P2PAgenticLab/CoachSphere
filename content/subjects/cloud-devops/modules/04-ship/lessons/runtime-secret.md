# The runtime reads the secret

The runtime identity reads the secret. A developer laptop does not hold the production value. The pipeline injects the name of the secret into the service, not the value. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A missing secret fails startup. The service does not start with an empty password and look healthy. The health check has to fail in that case, or you will route traffic to a service that cannot do its job. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Rotation creates a new version. Say when the old version stops being read. The moment is the new revision starting, not a hope that the next deploy will notice. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Logs do not print the secret. The test is a fixture value you search for in the log and do not find. A search you never run is not a test. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The deployer account and the runtime account stay different. The deployer can ship a revision. The runtime can read the secret. Neither account should do both. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Name the secret, the identity that reads it, and the startup result when it is missing.
