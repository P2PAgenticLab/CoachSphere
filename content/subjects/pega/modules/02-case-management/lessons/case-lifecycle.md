# Case lifecycle

A case type has a life cycle. The life cycle is drawn as stages. A stage is a business phase a person can name: Intake, Review, Fulfill, Resolve. Inside a stage, processes run. A process is a flow of steps. A step is either an assignment a person must do, or an automation the platform runs: a decision, a data call, a notification, a wait.

The primary path is the happy path. Alternate stages cover the work that is still real but not happy: a cancellation, a rework, a reject. Putting cancellation as a step in the middle of Fulfill hides it. An alternate stage keeps the primary path readable.

Status is not the same thing as stage. Stage is where the case is in the design. Status is the label operators and reports filter on, such as Pending-Approval or Resolved-Completed. You set status on purpose at the transitions that reports care about. If you leave the default status, every report becomes a guess.

Service levels sit on assignments and on the case. A goal is the soft time, a deadline is the hard time, and past deadline is the escalation. The escalation action should be a routing or a notification someone owns, not an empty rule you added because the form had a tab.

Child cases exist when a piece of work has its own life, its own assignments, and its own resolution. A fraud review that a different team completes, with its own SLA, is a child case. A single approval by the same operator is a step, not a child. Spinning off a child and then forgetting to wait for it is how cases resolve while the real work is still open. If the parent cannot finish until the child finishes, the parent waits.

Locking matters once two people can open the same case. Pega locks the case so a second update does not silently overwrite the first. If your design needs two people in one case at once, you have a design problem to talk about, not a lock to turn off on day one.
