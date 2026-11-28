# When rules, tables, and trees

Business policy changes more often than the process around it. Pega has rule types for that policy so a business change is a row or a condition, not a redeployed script.

A when rule returns true or false. Use it when the question is yes or no: is this customer gold, is the amount over the limit, is the case in a country we serve. Visibility, skip step, and start stage all consume when rules. If you only need a boolean, a decision table is extra machinery.

A decision table is a list of rows. Each row has conditions and a result. Pega returns the result of the first row that matches, unless you have a reason to evaluate more than one. That first-match behavior is why row order is the design. A "else" row at the bottom is the default you can explain. A table with no default is a case that falls through and does nothing.

A decision tree is the same idea nested: if this, then look at that. Trees are readable when the policy is a cascade. They become a maze when every branch is a different business concept. If you cannot read the tree aloud, it should be a table or two when rules.

Declare expressions calculate a value when its inputs change. The total of line items is a declare expression. It is not an activity you remember to call from three screens and forget on the fourth.

Activities still exist for procedural steps that are not policy: call a connector, write a history note, loop a page list when no list-processing rule fits. The guardrail is the test. If a business person could change the answer by editing a row, it does not belong in an activity.

Trace a decision from the case. The tracer shows which row fired. If you cannot say which row should fire for a gold customer with a high amount, you do not understand the table yet.
