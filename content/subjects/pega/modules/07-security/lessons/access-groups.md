# Access groups, roles, and privileges

A person signs in as an operator ID. The operator points at an access group. The access group is the bundle that matters: which application and which application version they run, which portal they land in, and which access roles they have. If you cannot name the access group for a case worker, you do not know what they can do.

An access role is a list of permissions on classes: open, modify, delete, run reports. A privilege is a finer switch a rule can require, such as the right to override a guardrail warning or to see a sensitive field. Roles grant privileges. You do not sprinkle privileges on the operator record as a shortcut, because the next person with that job will not have them.

The Administrator access group can see and change almost everything. It is for a break-glass operator, not for the team that works cases every day. A delivery that tests only as Administrator will ship a case worker who cannot open their own assignment. Test with the access group the worker will actually have.

Work queues and work groups decide routing. They are not a substitute for roles. Being on a queue does not mean you may delete a case. The role does.

Attribute-based checks use Access When and when rules so a worker sees their region's cases and not another region's. That is policy on the data, and it belongs beside the role, not in a report filter someone can forget.

Production rulesets are locked. The access group developers use points at an unlocked version. The access group case workers use points at the locked production version. Mixing those is how a tester edits a rule in production because their operator was convenient.
