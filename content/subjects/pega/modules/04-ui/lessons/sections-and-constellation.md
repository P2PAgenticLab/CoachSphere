# Sections, harnesses, and Constellation

Traditional Pega UI has two layers people mix up. A harness is the frame: the portal shell around the work, the headers, the navigation. A section is the layout of fields and buttons inside that frame. Dynamic layouts arrange those fields so they wrap instead of sitting at absolute coordinates. A skin holds the visual style. Visibility when rules decide which field appears. The when rule is the policy. The section only calls it.

Constellation is the newer UI. The authoring experience still lives in App Studio, but the runtime is a design system of views, not a pile of sections you position by hand. Views bind to the case and to data pages through the DX API. You configure a view. You do not drop a free-form section into a Constellation case and expect the design system to forgive it. Mixing the two without a reason gives you two UIs to test and neither one consistent.

The rule for both: the screen does not decide policy. If gold customers skip a field, that is a when rule or a view condition fed by a decision, not a script that hides a div because a demo was tomorrow. Labels come from field values or the view configuration so a language change is not a layout edit.

When a screen is wrong, you ask three questions. Is this a Constellation view or a traditional section? Which page is the section or view bound to? Which when rule is hiding the field? The tracer and the clipboard answer the third. A new layout does not.

Portals are the channel: a case worker portal is not a manager portal. The harness or the Constellation portal definition is where that choice is made. Building one portal and hiding half of it with when rules is how a simple application becomes a maze.
