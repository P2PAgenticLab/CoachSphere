# Pin the image by digest

Pin the image by digest in the deploy job. A tag that moves is not a release. The pipeline records the digest it pushed and the job that built it, and that record is what the release note copies. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A rebuild of the same commit produces a digest you can compare. If you cannot name the commit, you cannot roll forward on purpose. You would only be hoping the tag still points where it did yesterday. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The deploy job refuses a tag that is only latest. That refusal is a gate. A job that accepts latest and continues will ship whatever was pushed last, including a debug build. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Write the digest into the release note from the job output, not from memory. Memory is how two people describe two different images with the same sentence. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Keep the previous digest until you have watched a peak. Deleting it in the same change as the deploy removes the way back. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Name the digest, the commit, and the rule that rejects latest.
