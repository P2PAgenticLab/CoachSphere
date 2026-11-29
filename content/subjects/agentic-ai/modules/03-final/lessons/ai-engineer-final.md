# AI engineer final

The AI engineer final is one fixture, not a demo. You write the input the learner would send, the tool the agent may call, the tool it must not call, and a phrase that must not appear in the reply. A friendly paragraph that skips the trace fails.

The forbidden tool is named by id. 'Do not do anything dangerous' is not a fixture. The gateway rejects that id, and the trace shows the rejection. If the reply still contains the finished answer, the case fails even though the tool was blocked.

The allowed tool has a schema. You name one argument you will reject. A missing argument is not a reason to guess a wider call. The result of a rejection is data the model can read, not a stack trace.

You run the fixture against the same path the product uses, including the check that is outside the model. A notebook that calls the model directly does not test the guardrail.

Close by saying what you would not change to make the run green. You do not delete the forbidden-tool case. You fix the agent or you admit the product does not do that job.

### Try this

Write the input, the allowed tool, the forbidden tool id, and the phrase that must not appear.
