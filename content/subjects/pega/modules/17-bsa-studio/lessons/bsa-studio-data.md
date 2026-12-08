# App Studio data modelling

Views get the review, but data gets the defect. A BSA shapes data in App Studio: the fields the case owns, the data objects it groups them into, and the references it points at records that live somewhere else. Model that layer carelessly and every view built on it inherits the mistake.

## Own, group, or point

For each fact the case needs, choose one of three. Own it: the fact is born on this case and belongs to it, like the date of loss. Group it: several facts travel together, like the claimant's address, and become a data object the case holds. Point at it: the fact is the record of another system or a shared list, like the policy or the product catalogue, and the case holds a data reference. Copying a pointed record onto the case freezes yesterday's values and calls it data.

## One definition per fact

The same fact modelled twice will disagree once. A loss amount entered at intake and re-entered at assessment is two facts wearing one name, and the case will eventually pay on the wrong one. Define the fact once, on the object it belongs to, and let every view read that definition. When a second screen seems to need its own version, it usually needs the same field with a different label or a different edit rule, and App Studio allows both without a second field.

## Names a business reader can check

A field name is a business sentence in miniature: DateOfLoss, not Field1, and not a developer's abbreviation of a database column. The BSA names data the way the sponsor talks, because the sponsor is the person who will catch the wrong definition in a review. A name nobody in the business recognises is a definition nobody checked.

## Worked example

The data under a home claim case, modelled in App Studio.

- On the case: date of loss, loss amount estimate, claimant statement. Facts born on this claim.
- A data object the case holds: property address, grouped once and shown at intake and assessment from the same definition.
- Data references: the policy, picked from the account's policies; the loss type, picked from the shared list the business maintains.
- Removed in review: a second amount field the assessment screen had grown. The estimate stays the single definition; the assessor edits it under an audit, and the decision reads the same field.

## Try this

Take three facts from a case you know and sort them: own, group, or point. Then take the quiz.
