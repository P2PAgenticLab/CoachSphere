# Data requirements

A story says what the case worker can do. It rarely says what the stage needs to know. A data requirement is the written statement of the data one stage depends on: the field, the stage that needs it, where the value comes from, whether it is required, and how it is checked. A BSA writes these before build, while the sponsor can still correct them cheaply.

## Four facts for every field

Write the stage first. A field with no stage is a property looking for a reason. Then the source: typed by the user, picked from a reference list, calculated, or carried in from another system. Then required or optional, stated for that stage, because a field optional at intake can be required at decision. Then the check: a format, a range, or a match against a record the business trusts.

Do not write "the system validates the input." Name the check. A date of loss checked against the policy period is a requirement. A field marked important is an opinion.

## Values, references, and lists

Some data is a single value: a date, an amount, a yes or no. Some data is a reference to a record that already exists, such as the policy or the product. The case points at that record; it does not copy it, so a corrected policy corrects every case that points at it. Some data is a list: the documents received, the people on the claim. Write which of the three each item is. A builder who guesses will guess wrong in the direction that costs a release.

## Worked example

A claim intake stage for a home policy.

- Policy: a data reference the claimant picks from the policies on their account. Required. Checked against the account, so a claimant cannot file on a policy they do not hold.
- Date of loss: a single date value the claimant types. Required. Checked to fall inside the policy period.
- Loss amount estimate: a single currency value. Optional at intake, required at the assessment stage.
- Supporting documents: a list the claimant adds to. Optional at intake; the assessor's stage asks for the missing ones by name.

Each line names the stage, the kind of data, and the check. A builder can build from it, and a sponsor can correct it in the room.

## Try this

Pick one stage of a case you know and write one field with its stage, source, required state, and check. Then take the quiz.
