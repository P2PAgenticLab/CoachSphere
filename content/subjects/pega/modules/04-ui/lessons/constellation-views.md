# Constellation views

A Constellation view is the screen a person sees for one moment of the case. It is not a section you drop onto a harness. The view is bound to a step, and the fields on it are the fields that step needs.

## What a view holds

A view lists fields and other views. A field is one fact: the amount, the applicant name, the decision. A partial view is a group of fields you reuse, such as an address block. You do not draw a layout grid and then hope the data arrives. You pick the fields, and the design system places them.

Read-only and editable are different. The review step shows the amount the customer asked for as read-only. The intake step lets the customer edit it. Putting an editable amount on the review view lets a reviewer change the request without a record of who did it.

## Actions

An action is a button that moves the case: Submit, Approve, Send back. The action belongs on the assignment view, because that is the step a person owns. A button on a read-only summary that has no assignment does not know who clicked it.

Do not add a field to the view because the case type has the property. Add it because this step's user needs it. A fraud reviewer does not need the customer's marketing opt-in.

## Worked example

A loan has two views.

- Intake view: amount requested (editable), product (a data reference the customer picks), applicants (a list the customer adds). The action is Submit, and it routes to the intake queue.
- Review view: amount requested (read-only), product name (read-only), the underwriter's decision (editable). The actions are Approve and Send back.

The address partial is on the intake view only. The reviewer does not retype the address.

## Try this

Name one field that is editable on intake and read-only on review. Then take the quiz.
