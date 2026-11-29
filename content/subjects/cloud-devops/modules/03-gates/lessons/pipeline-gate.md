# A gate before you ship

A pipeline gate is a command that can fail the job. The test suite, the secret scan, and the image build are gates if a non-zero exit stops the deploy. A step that always exits zero is a log, not a gate.

Name the branch the gate protects. Main is protected. A feature branch can be looser, and you say so. If every branch can deploy to production, you do not have a gate.

The secret scan looks for a token shape, not for the word password in a lesson. A failure blocks the merge. Skipping the scan with a comment is an incident you have not had yet.

Keep the deploy step after the gates. Reordering so you push the image first and test later means production can run a build the tests would have rejected.

Write the one line a reviewer reads: which command, which branch, what a red job means. That line is the policy. Write the check down before you add a second route, a second revision, or a second sentence of explanation. The first check is the one a reviewer can rerun tomorrow morning without asking you what you meant.

### Try this

Name the command that must fail the job, and the branch it protects.
