# Acceptance criteria

A story says what the case worker can do. Acceptance criteria say how anyone can tell it was done. A criterion is testable when a tester can set up the condition, take the action, and observe the result on the case, without asking the author what they meant. "The system handles documents correctly" fails that test three times in nine words.

## Given, when, then — in plain words

Write the condition first: given a claim in the Assessment stage with no documents received. Then the action: when the assessor requests the police report. Then the result a tester can see: the case shows the request, names the document, and sets the due date the service level promises. The form matters less than the discipline. Each part names something on the case, so a pass or a fail is a fact, not a taste.

One criterion per behaviour. A story with eight criteria is either honest about a wide story or hiding two stories. A story with one vague criterion is hiding all of them.

## Write the negative case

The criterion everyone forgets is the one where the answer is no. The document arrives in the wrong format. The claimant never responds. The amount is below the threshold. A story whose criteria cover only the happy path will pass its demo and fail its first real week. The BSA writes at least one criterion where the case must refuse, wait, or send back, and says what the case shows while it does.

## Agreed before the sprint

Criteria are part of the story, agreed in refinement, not a test plan written after build. A criterion the team meets at UAT is a change request wearing a test case. When a criterion cannot be tested as written, that is the refinement conversation, held while changing it is still cheap.

## Worked example

Story: as an assessor, I request the documents a claim is missing so the claimant knows exactly what to send.

- Given a claim in Assessment with no documents received, when the assessor requests the police report, the case shows the request on the claimant's view, names the document, and sets a due date ten working days out.
- Given the same claim, when the claimant uploads a file that is not the police report, the case keeps the request open and shows the assessor the mismatch.
- Given a request open for ten working days with no upload, when the service level passes, the case flags the request to the assessor's queue and tells the claimant the claim is waiting.

Three criteria: the behaviour, the refusal, and the wait. A tester can run all three without asking anyone what the story meant.

## Try this

Take a story you know and write one criterion with its condition, action, and observable result, plus the negative case. Then take the quiz.
