# Analytics engineer final

The analytics engineer final is one model. You name the grain, the test that would catch a duplicate or a null key, and the source you trust. A model with no grain is a table you cannot explain. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The grain is what one row means. You say it in the business's words: one row is one order, or one row is one customer on one day. If two rows can describe the same thing, the grain is wrong. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The test is unique or not-null on the key you named. A test that always passes does not count. You say which bad row it would catch. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

The source is a staging model or a table you can point to. The warehouse is not a source. You name the relation a reviewer can open. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

You also say what you would not aggregate away. A sum that hides the bad row fails the final, because the test has to be able to see the row. Write the sentence a reviewer can rerun tomorrow without asking what you meant. If you cannot name the failure, the check is not finished.

### Try this

Name the grain, the key the test checks, and the source relation.
