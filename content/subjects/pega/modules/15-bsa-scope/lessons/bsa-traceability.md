# The traceability standard

Traceability is a chain, and the standard is that the chain has no gaps. Every requirement traces back to an outcome and forward to a stage, a story, and a test. When any link is missing, the requirement is a rumour with a reference number.

## The chain

Outcome to requirement. The requirement exists because the outcome needs it. A requirement that cannot name its outcome is scope nobody ordered.

Requirement to stage. The requirement belongs to a stage of the case. Work that happens between stages belongs to the stage that produces it or the stage that consumes it, and the trace says which.

Stage to story. The stage is built by stories. A stage with no story is a drawing. A story with no stage is a feature request floating free of the path.

Story to test. Every story carries the test that proves it: the field, the value, the stage the case reaches. A story whose test is a demo someday is not traced.

## The two walks

The forward walk starts at the outcome and follows one requirement down the chain to its test. It finds requirements that were written and never built, and stages that were drawn and never tested.

The backward walk starts at a failing test, or at a change request, and follows the chain up to the outcome. It answers the two questions a change always asks: what breaks if we touch this, and whose outcome pays for it. A chain that only walks forward cannot answer either.

The standard is checked by walking, not by counting links in a tool. A matrix full of links that nobody has followed is decoration. Pick three requirements at random each release and walk them both ways. A gap found by the walk is fixed in the chain, not in the report about the chain.

## Breaks the standard catches

A test that traces to no story is testing something nobody agreed to build. A story that traces to no outcome is work the sponsor never asked for, found cheaply here instead of in a budget review. An outcome with no requirement under it is a promise with no plan, and the walk says so while there is still time.

## Worked example

A mortgage case. The outcome: a decision on a complete application within ten working days.

The requirement: where the applicant's income is variable, the case must request two years of income evidence before the decision stage. Forward walk: it traces to the verify stage, to the story that adds the evidence request when income type is variable, and to the test that creates an application with variable income and sees the request raised before decide.

The change request: drop the second year of evidence to speed decisions. Backward walk: the test fails first, then the story, then the requirement, then the outcome it protects — the decision within ten days was priced on verified income, and the lender's audit rule sits behind the requirement. The change is not a small edit. It reopens the outcome and the audit position, and the sponsor decides it with that price visible.

One requirement, walked both ways, and the change meeting takes five minutes instead of a month of surprises.

## Try this

Pick one requirement from a case you know and walk it forward to its test, then pick its test and walk back to the outcome. Write the first gap you find. Then take the quiz.
