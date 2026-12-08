# Handing a case design to the build team

The handoff is not a meeting. It is a package that a build team can work from when the BSA is not in the room, plus one walkthrough whose job is to find out where the package fails. If the builders leave the walkthrough with questions only the BSA can answer, the handoff has not happened yet; a dependency has been created instead.

## What the package holds

Four things. The case itself, shaped in App Studio: stages, steps, data, and views, as designed, not as slides about the design. The decision record: every contested call from DCO, with its decider and its revisit trigger, so the build team does not relitigate settled questions or, worse, guess at them. The stories, with acceptance written as checks. And the open questions list: what is not decided, who owns each item, and the date by which an answer starts costing the build.

Slides alone are not a package. A slide shows the case as the BSA wishes it looked. The builders need the case as it is, including the parts that are unfinished, labelled unfinished.

## The walkthrough tests the package

Builders read the package before the walkthrough and bring marks, not questions from a cold read. In the walkthrough, the BSA walks the case stage by stage and the builders say, at each stage, what they cannot yet build or cannot yet test. Each gap becomes either a fix in the package on the spot or an open question with an owner.

The BSA does not defend the design in the walkthrough. Defending turns gaps into arguments, and arguments are won by the person who talks best, which is not evidence the package works.

## After the handoff

The BSA stays reachable, on a named rhythm: a standing slot in the build team's week, not a promise to be around. Questions that arrive get answered into the package, so the answer exists for the next reader. An answer given in chat and never written back is a gap scheduled to reopen.

## Worked example

A claims case is handed over. The package holds the case in App Studio, fourteen stories, and the decision record from three DCO sessions. The walkthrough finds three gaps.

- The Review stage routes to a queue the builders cannot find in the case. It was renamed in the last workshop and the case was not updated. Fixed on the spot.
- The coverage decision rule is in the record as "per policy", with no table. The BSA thought the rule was settled; the record shows it was only discussed. It goes on the open questions list, owner the BSA, answer needed before the review stories are built.
- The document store's failure path is missing: nobody designed what the case does when the store is down. New open question, owner the lead architect, dated against the integration story.

The handoff takes ninety minutes. The three gaps would otherwise have arrived as three blocked stories in the first build week, each with a meeting attached.

## Try this

Assemble the package for your current case. Count what is missing against the four parts, and write the first open question with its owner and date. Then take the quiz.
