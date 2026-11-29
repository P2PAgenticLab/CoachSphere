# Multi-agent orchestration

One agent that can call tools is already a loop. A second agent is worth adding only when the jobs are different and you can say which agent owns the last word. A planner that writes steps and a worker that performs them is a split you can test. Two agents that both rewrite the same answer is a race.

Give each agent a name, an input, and a stop. The planner stops when the step list names a tool and a done check. The worker stops when that check is true or when the step budget is spent. If neither stop is written down, the pair will keep talking until the token bill stops them.

Pass a small record between them, not the whole transcript. The record holds the goal, the current step, the tool result, and the remaining budget. The next agent reads that record. It does not invent a new goal. When the record is the contract, a reviewer can see which agent changed which field.

Keep a single place that decides the handoff. That place is code, not another model. It looks at the record and chooses the next agent, or it stops. A model that chooses the next model without a budget will call itself. Put the budget in the code and log which agent ran.

When a handoff fails, keep the record. The next run should start from the failed step, not from a fresh conversation that has forgotten the tool result. A retry that drops the record is a new task, and you will not know which agent was wrong.

### Try this

Name two agents, the record they share, and the code check that stops the loop.
