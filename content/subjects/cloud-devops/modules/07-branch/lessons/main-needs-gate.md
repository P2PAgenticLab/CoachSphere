# Main requires the gate

Main requires the gate before a merge. A direct push to main is the exception you do not use for a feature. If the gate can be skipped by pushing, you do not have a gate. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The commit you merge is the commit the gate ran on. A follow-up commit after a green check, with no new check, is an untested change riding a green badge. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The rule matches the branch you protect. A rename that leaves the rule pointing at the old name is a hole. Read the branch name in the rule before you call the protection done. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The history stays readable. A commit message says the behavior a reviewer can check. The word fix, alone, is not a message. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A feature branch can be looser, and you say so. Production only moves from main. If every branch can deploy to production, the protection is decorative. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Name the branch the rule protects, and what a commit after a green check must do.
