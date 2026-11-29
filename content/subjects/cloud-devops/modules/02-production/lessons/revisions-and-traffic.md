# Revisions and traffic

A Cloud Run revision is the service as it was deployed: the image, the environment you set then, and the instance settings. You do not edit a revision in place. You deploy a new one. The old one stays so you can send traffic back.

Traffic is a percentage you assign. A production change starts with a small share on the new revision and the rest on the one that was serving. You watch errors and latency. Then you move the rest, or you move the new revision back to zero. A deploy that sends one hundred percent before you have looked is a bet.

Name the revision in the release note. The note says the image digest, the percent you moved, and who can roll it back. A tag that moves is not an identity. The digest is. If you cannot say which digest is serving, you cannot say what you shipped.

Keep at least one previous revision ready to receive traffic. Deleting it to tidy the list removes the rollback. Tidy the list after the new revision has served a full peak, not during the change.

A revision that fails its startup check should receive no traffic. The platform can hold it back. Do not point users at a revision that is still crash-looping because the deploy command finished. Finished means the API accepted the revision. It does not mean the process is healthy.

### Try this

Write the digest you would ship, the first traffic percent, and the revision you would send traffic back to.
