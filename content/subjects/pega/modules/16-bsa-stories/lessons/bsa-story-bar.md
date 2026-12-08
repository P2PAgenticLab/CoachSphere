# The story quality bar

A story quality bar is a short list of checks a reviewer can run in two minutes. A story that clears the bar can enter a sprint. A story that fails goes back with the failed check named, not with a feeling that it is not ready.

## The five checks

One persona. The story names the person who does the work: the adjuster, the intake clerk, the hiring manager. A story for everyone is a story for no one.

One outcome. The story ends with one thing true that was not true before: the decision recorded, the letter sent, the stage moved. Two outcomes means two stories.

One stage. The story belongs to one stage of the case. Work that crosses stages hides the handoff, and the handoff is where cases stall.

Testable acceptance. Each acceptance line names what a tester can see: the field, the value, the stage the case moved to. An acceptance line that says the user is satisfied cannot be run.

The out-of-scope line. The story says what it deliberately does not cover: the legacy import, the external bureau, the report for another team. A story without that line grows during the sprint.

## Failing the bar

A story fails on the first check it misses, and the review stops there. Fix that check before arguing about the rest. A story rewritten for size still fails if its acceptance cannot be run. Order matters because it keeps reviews short and the same every week.

Size is a result of the checks, not a separate one. A story with one persona, one outcome, and one stage usually fits a sprint. A story that needs a size argument usually fails an earlier check.

## Worked example

An employee onboarding case. The story as submitted:

"As HR, I want onboarding handled so new hires are ready on day one."

It fails the first check and the rest. HR is a department, not the persona who does the work. Handled is not an outcome. Day one readiness crosses three stages: offer, documents, and equipment. No acceptance line can be run. Nothing is out of scope.

The rewrite, for the documents stage only:

"As the onboarding coordinator, I record the signed offer and the tax form against the new hire's case, so the case moves to the equipment stage with both documents on file."

Acceptance: the coordinator opens the case, sees both documents listed, and the case sits in the equipment stage. Out of scope: equipment ordering and the first-week training schedule.

The rewrite passes all five checks. It is also visibly smaller, and nobody had to argue about size.

## Try this

Take the weakest story in your current backlog and run the five checks on it in order, naming the first one it fails. Then take the quiz.
