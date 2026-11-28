# Agents

An agent is a loop. The model may call a tool, see the result, and call again. The loop needs a stop: a maximum number of steps, a finished shape, or a failure you refuse to paper over. Without a stop, the loop is a bill.

Do not describe the agent as a colleague. It does not own the work. You do. The log of each call is how you explain what happened to someone who was not there.

Split roles when one prompt is doing every job. A planner that also grades itself and also sends the message will hide the mistake. One prompt, one job. The grader does not get the tool that writes.

The happy path is not the test. Force a tool failure and confirm the agent stops in a status a person can find. An empty success is the failure mode to refuse. Write the stop where a reviewer can see it: a step limit, a finished shape, or a failure you will not paper over. If the only way to end the loop is to close the laptop, the agent is not finished.

### Try this

Name the stop, the one job of the agent, and the failure you will force before you trust the loop.
