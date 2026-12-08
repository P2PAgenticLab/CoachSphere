# Naming cases, stages, and steps

Names are the part of the design everyone uses every day. A case name is spoken in meetings, printed in reports, and read by people who will never open the application. The naming standard keeps those names in the business's words, because the business has to live with them long after the build team has moved on.

## Case types: a business noun phrase

A case type names the work the business recognises: Building permit application, Employee onboarding, Insurance claim. Not the system, not the department, not the technology. A name with the word portal, workflow, or module in it names the tool, and the tool is not the work.

The test: a sponsor can say the name in a sentence to someone outside the project, and that person knows what the case is about.

## Stages: where the work stands

A stage name says where the case stands in words the business uses for its own process: Submitted, Under review, Approved, Paid. A stage named after a screen, a rule type, or a team fails the test, because the case will outlive all three.

Keep stage names short enough to fit a report column and plain enough to survive a status call. If a stage name needs a footnote, it is two stages or the wrong word.

## Steps: a verb the worker can do

A step is an action a named person takes: Verify income, Request site plan, Record decision. Start with the verb. A step named as a noun — Documents, Review, Processing — tells the worker nothing about what to do when they open it.

One verb per step. A step named Verify and approve hides two actions, usually owned by two different people, and the case will stall at the seam.

## Fields: the name the report reader knows

A field name is the words the business puts on the form and in the report: Application fee, Coverage tier, Decision date. Internal codes and abbreviations belong in the description, not the name. When the report and the screen disagree about a field's name, people stop trusting both.

## Renaming late

Names are cheap at DCO and expensive after cases are in flight. A rename after go-live means retraining, reprinting, and a translation table in every report for a year. That is why the standard is applied when the draft life cycle is drawn, not polished afterwards. A name that fails a test at DCO is a five-minute fix. The same name at month three is a project.

## Worked example

A permits case arrives from a first draft with these names: case type Permit workflow module, stages Data entry, Processing, Review screen, Closure, steps Documents, Checks, Final.

Renamed to the standard. Case type: Building permit application. The sponsor test passes; a resident knows what it is.

Stages: Submitted, Under review, Decided, Issued. Each one is where the case stands, in the words the permits office already uses on its counter.

Steps: Record application, Verify site plan, Check zoning, Record decision, Issue permit. Each starts with the verb its worker performs. The old step Checks hid two owners, the zoning officer and the fire inspector, and split into Check zoning and Check fire access when the standard was applied.

Fields: Application fee replaces FeeAmt, and Decision date replaces DtDec. The monthly report now reads the same as the screen.

## Try this

Take the draft life cycle of a case you know and run the three tests on its names: the sponsor sentence for the case, the status call for the stages, the verb for each step. Then take the quiz.
