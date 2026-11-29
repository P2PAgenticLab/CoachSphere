# Field types and data references

A case field is a fact about this piece of work. The type of the field says whether that fact is one value, a list, or a pointer at a record that already lives somewhere else.

## One value, a list, or a group

A loan amount is a single value. One case, one number. Applicant names, when a case can have several, are a page list: an ordered list of pages, each with the same fields. A value group is a named set, such as a phone number for home and a phone number for work, not an ordered queue.

Do not store a list by pasting commas into one text field. Reports cannot filter "the second applicant" out of a string.

## Copy or reference

Embedded data is copied onto the case. Use it for facts that belong to this work and should not change when a master record changes: the amount requested on this application, the date the customer signed.

A data reference points at a data page or a data type. Use it for a product, a customer, or an office that many cases share. The case stores the identifier. The data page loads the current name and address. If you embed a full copy of the customer, the case goes stale the day they move.

## Worked example

A loan case:

- Amount requested: a single currency value, embedded. It is this application.
- Applicants: a page list, embedded. Each page has a name and a role. The list is part of this case.
- Product: a data reference to the product data type. The interest rate is read from the product data page, not typed onto the case.

If the product rate changes tomorrow, open applications can read the new rate or the rate as of submission, depending on the refresh you chose. The amount the customer asked for does not change with that rate.

## Try this

For one case you know, name one embedded field and one data reference, and say why they differ. Then take the quiz.
