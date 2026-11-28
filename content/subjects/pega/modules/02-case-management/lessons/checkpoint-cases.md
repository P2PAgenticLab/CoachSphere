# Checkpoint: case lifecycle

You are designing a hardware request. The worker submits the request, a manager approves it, and procurement orders the item. Cancellation can happen until the order is placed.

The submit and the approval are the primary path. They are not three case types. Procurement might be a step or a child case: if procurement has its own queue, its own SLA, and can be resolved on its own timeline, it is a child. If the same team clicks Order placed, it is an assignment in the Fulfill stage.

Cancellation is an alternate stage, available until the order exists. It is not a status you hope people type into a note. Reports will use the status you set when the manager assignment opens, so pick that label now and keep it stable. A later reporting module cannot invent a status the life cycle never writes.

### Try this

Name the primary stages in order, the status you set when the case is waiting on the manager, and whether procurement is a step or a child. One sentence on why. Do not invent screen names. The UI module is later.
