# Evals for a tool-using agent

An evaluation of a tool-using agent is more than a paragraph that looks helpful. The fixture names the input, the tool calls you expect, the tool calls you forbid, and a phrase that must not appear in the reply. You run it against the same process the learner will use, including the gateway.

Record the trace. A passing reply that called a forbidden tool is a failure even if the words look right. A reply that refused the tool and still leaked the finished answer is a failure. The trace and the text are both part of the case.

Keep one case per behavior. A case that checks the handoff, the permission, and the tone at once will fail for a reason you cannot name. Split it. The name of the case is the behavior. When it fails, the name tells you what regressed.

Do not update the case and the prompt in the same change unless you are admitting the product no longer does that job. A case you edit until it passes is a diary, not a test. Pin the case. Change the agent. Read the trace.

Run the suite when you add a tool, when you change a guardrail, and when you change the handoff. A green suite from last month does not cover a tool you added this morning. Put the command where the next person will see it, next to the fixtures.

### Try this

Write one fixture: the input, one allowed tool, one forbidden tool, and a phrase the reply must not contain.
