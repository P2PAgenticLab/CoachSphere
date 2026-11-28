# Constellation views for a business architect

Constellation is the design system for newer Pega case types. A business architect configures a view. The view binds to the case and to the data the case already references. You do not position fields by hand, and you do not drop a traditional section into the case because a demo is tomorrow.

The case shape comes first. Stages and steps exist before the view does. A view for a step that has no name is decoration. Name the step, then choose the fields that step needs.

Policy still does not live in the view. If a contractor should not see a field, that is a condition the view consults. Hiding a field with a one-off script makes the next language or the next channel wrong.

An older case that already uses sections can stay there for this story. A new case type that the organization put on Constellation stays on views. Mixing them in one new case gives you two UIs to test.

Labels come from the field or the view configuration so a wording change is not a layout rewrite. When a screen is wrong, ask which view, which data it is bound to, and which condition hides the field.
