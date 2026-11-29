# Friday checkpoint: the service started

The Friday startup checkpoint is three facts. The revision that is serving, the digest of its image, and the first health check that returned success after a check you know can fail. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A health check that always returns success is not the check. It has to fail when the secret is missing or the process is not listening. Say which failure you have seen at least once. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The previous revision is still listed. You can send traffic back to it. A checkpoint that deleted the previous revision has removed the way back. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

You read the digest from the revision, not from a tag. The tag is a nickname. The digest is the identity. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Stop when the three facts are written. The checkpoint is not the place to design the next feature. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Write the revision, the digest, and the failure the health check has shown.
