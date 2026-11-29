# Guardrails

A guardrail is not a sentence in the prompt that says please be careful. It is a check your process runs on the way in and on the way out. On the way in, it drops secrets, trims the document to what this user may see, and refuses a request that asks for the finished exercise. On the way out, it blocks a tool the role cannot call and stops the loop when the budget is spent.

Put the check where a model cannot skip it. A prompt reminder is advice. A filter on the tool gateway is a rule. If the model can call the tool by describing it differently, the check was only in the prompt. Name the tools the role may call and reject the rest by id, not by a keyword in the argument.

Log the stop. The learner should see a short reason: the budget was spent, the tool is not allowed, or the request asked for the answer key. A silent stop looks like a broken coach. A reason is something you can put in a fixture.

Do not hide the guardrail inside a second model that you hope will be stricter. That model can be talked out of the rule. The rule belongs in code that returns the same result every time for the same input. Use a model to draft the reply after the check has already passed.

Review the stops the way you review a failed test. If people keep hitting one stop, either the task is wrong or the tool list is wrong. Widening the tool list because the stop is annoying removes the guardrail. Change the task or explain the stop.

### Try this

Name one request you will refuse and the reason the learner will see.
