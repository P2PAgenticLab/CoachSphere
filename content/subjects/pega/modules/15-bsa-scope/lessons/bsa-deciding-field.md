# The field that chooses the next stage

Name one field that chooses the next stage. If two fields both seem to decide, you have not finished the design. Pick the field the business would argue about in a workshop, and say what the other field is for.

The field has allowed values. Yes and no, or a short list the business owns. A free-text note is not a deciding field because nobody can test it. Write the values next to the field name.

If the business can change a value without a developer, the choice is a decision table or a when condition. Show them the row they would edit. Do not hide that row inside an activity.

A missing value needs a stage, not a crash. Say where the case waits when the field is blank, and who fills it. That wait is part of the happy path's guard, not an afterthought.

Trace a sample where the field is the first value, then a sample where it is the second. Both traces should name the stage they land in.

Read the Academy page https://academy.pega.com/mission/business-architect/v4 for the vendor vocabulary, then restate the check in your own words.

### Try this

Name the field, its allowed values, and the stage for a blank value.
