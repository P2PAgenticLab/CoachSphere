# Drill: story misses

A story miss is a defect that survives writing and is found in the demo. This drill works the other way: you read stories other people wrote, find the miss while repair is still cheap, and fix the story in its own words.

## The misses that repeat

Two assignees in one story is a miss. Each assignee carries a different definition of done, and the sprint review argues about which one was promised. Acceptance written as a feeling is a miss: "the adjuster is happy with the screen" cannot be shown, so it cannot be accepted. A story that names no stage is a miss. Without the stage, nobody can say where the case stands when the story is done.

The missing out-of-scope line is the quiet miss. Work that is not named as out will be assumed in, usually by the person demoing. A story that needs a new integration and a new view and a data migration is three stories wearing one title; that is a miss of size, and it is the one that blows up the sprint.

## How a drill runs

Read the story once for the outcome: who does what, and what is different when it is done. Read it again for the misses, in a fixed order: assignee, stage, acceptance, out-of-scope, size. The fixed order matters. Under time pressure you do not rise to the occasion; you fall to the order you practised.

Repair in the story, not in a comment on the story. A comment is where repairs go to be forgotten. The repaired story is the only artifact the build team reads.

## Worked example

A story arrives for drill: "As an adjuster, I want the claim screen improved so that work is faster. Assigned: Priya and Tom. Acceptance: the team agrees it looks better."

Three misses are planted.

- Two assignees. The repair splits the story: Priya takes the intake view, Tom takes the document list, each with its own acceptance.
- Acceptance is a feeling. The repair writes a check: the adjuster records the loss date and the coverage type on one view, and the case moves to the Review stage.
- No stage is named and nothing is out of scope. The repair names the Intake stage and adds the line: historical claim import is out of scope for this story.

The repaired story is longer than the broken one. That is normal. A short story with three misses is not concise; it is unfinished.

## Try this

Take the last story you wrote. Run the five checks in order and repair the first miss you find, inside the story. Then take the quiz.
