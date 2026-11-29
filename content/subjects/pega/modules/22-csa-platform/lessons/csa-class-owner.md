# Which class owns the rule

The class is the owner. A case type class owns behavior only that case should see. A shared work class owns behavior every case of that kind should see. Pick the narrower class that is still true. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Do not put a one-case behavior on a framework class. The next application inherits it, and you will not remember why a stranger case changed. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

A data class owns data rules. A case behavior sitting on a data class means the boundary slipped. Move the rule back to the case. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

When two case types need the same behavior, decide whether they share a class or share a parent on purpose. Sharing by accident is how a change in one case breaks the other. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Name one class you considered and rejected. The rejection is the design. The class you picked is only half of the answer. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

Use https://academy.pega.com/mission/system-architect/v5 for vocabulary, then close it and write the check from the note in front of you.

### Try this

Name the class you picked, the class you rejected, and why the rejected class was too wide or too narrow.
