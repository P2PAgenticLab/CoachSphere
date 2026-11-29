# Cloud and DevOps final

The Cloud and DevOps final is one release. You name the image digest, the secret the runtime reads, the gate that can fail the job, and the revision you would send traffic back to. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A moving tag fails the final. The identity is the digest you read from the revision, not a label that can change after you looked away. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A secret value in the note fails the final. You write the secret's name and the account that reads it. The value stays in the secret store. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The gate is a command with a non-zero exit, and it runs before the deploy. A step that always exits zero is a log. Name the command. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The rollback revision is one you did not delete. If the only revision left is the one you just shipped, the final is incomplete even when the new revision looks healthy. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Write the digest, the secret name, the failing command, and the rollback revision.
