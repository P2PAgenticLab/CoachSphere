# Plain language on every view

A view is read by a person doing a job, not by the team that built it. The standard is simple: every word on the view is a word the persona uses at work, and every sentence tells that person what to do or what happened. If a case worker has to ask what a label means, the BSA wrote the label wrong.

## Labels name the business fact

A label is the business name of the field, not the property name and not the system name. "Household income" is a label. "pyAnnualIncomeAmt" is not. "Date the tenancy starts" is a label. "StartDt" is not. When the business has two names for one fact, pick the name the persona's own forms use and use it on every view.

Do not shorten a label until it stops meaning anything. "Amt" saves four characters and costs a phone call. The view has room. Use the whole word.

## Instructions say what happens next

An instruction is one or two short sentences above the fields it explains. It says who should act, what they enter, and what happens when they submit. "Enter the rent the tenant pays each month. The case then goes to the affordability check." That is an instruction. "Please utilise this screen to input the relevant details" is not. It names no fact and no next step.

Cut every word that does no work. Prefer the short word the persona says out loud: use, not utilise; before, not prior to; about, not regarding. One idea per sentence. A sentence a worker must read twice is a defect at the same level as a wrong route.

## Errors name the field and the fix

An error message has two parts: which field is wrong, and what to enter instead. "Tenancy start date: enter a date after today" passes. "Invalid input" fails, because the worker cannot tell which field or what would fix it. Never show a code, a property name, or a stack message to a case worker. The log can hold the code. The view holds the fix.

Write the error at the same reading level as the label. If the worker needed help to read the error, the error created the support call it was meant to prevent.

## Worked example

A housing benefit intake view arrives from build with these words:

- Label: "pyClaimantDOB" — rewritten as "Your date of birth".
- Instruction: "Please utilise this facility to furnish particulars of cohabitants" — rewritten as "Tell us who else lives with you. We check the rent against the whole household."
- Error on submit: "Error: field validation failed (pxObjClass)" — rewritten as "Number of bedrooms: enter a whole number, like 2."

Nothing about the case changed. The fields, the route, and the decision are the same. Only the words changed, and the worker can now finish the step without calling anyone.

## Try this

Take one view from a case you know. Rewrite one label, one instruction, and one error to this standard. Then take the quiz.
