# Microjourneys

A case serves more than one person. The applicant, the underwriter, and the manager all touch the same loan, but none of them walks the whole life cycle. A microjourney is the slice of the case one persona completes: the stages and steps that persona starts, works, and finishes. Pega uses the word for that slice, and a business architect draws it before writing stories for it.

## One persona, one slice

Name the persona first. A microjourney with no persona is the whole case drawn again. The applicant's slice is applying and tracking. The underwriter's slice is assessing and deciding. They share a case, not a path. When a sponsor asks why an applicant sees a screen about internal risk codes, the answer is usually that nobody cut the slice.

A persona is a role with a goal, not a named employee. Priya the applicant is a person. Applicant is the persona. Build the slice for the persona, and the people who hold that role can complete it.

## Where a slice starts and ends

A microjourney starts when the persona enters the case and ends when that persona's outcome is true. The applicant's outcome is a decision they can read. The slice does not end because a screen ran out of fields. If you cannot state the outcome in one sentence, the slice is too wide.

Slices overlap on purpose. Two personas can work the same stage in different steps. What they must not do is silently depend on each other. If the underwriter's slice needs a document, the applicant's slice is where the document is asked for, and the case shows both.

## Worked example

A home loan case has three personas.

- Applicant: Apply (details and documents), Track (status and requests), Accept (read the decision, accept the offer). The outcome is an accepted offer.
- Underwriter: Assess (income, property, risk), Decide (approve, decline, or ask for more). The outcome is a recorded decision.
- Manager: Review exceptions only. The outcome is an exception cleared or sent back.

The applicant never sees the risk step. The manager never appears on the happy path. Each slice is a set of stories a team can finish without building the other two.

## Try this

Take a case you know. Name one persona and write the outcome that ends their slice in one sentence. Then take the quiz.
