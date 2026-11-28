# REST and SOAP connectors

A connector is how Pega calls another system. Connect REST talks HTTP and JSON to a modern API. Connect SOAP talks XML to a service that still publishes a WSDL. The choice is the other system's contract, not a preference for newer acronyms. You do not wrap a REST call in a SOAP connector because a template said SOAP.

Authentication does not live in the connector as a pasted password. An authentication profile holds the OAuth client, the basic credentials, or the certificate, and the connector references that profile. Rotating a secret is a profile change, not a hunt through every rule that calls the API.

The case flow should not be the only place that knows the URL. A data page whose source is the connector gives every screen and every automation the same read. The data page's response data transform maps the payload into the properties the application actually uses. Mapping twenty fields you never show is how a rename in the other system breaks a case that did not need those fields.

Errors are case design. A 404 might mean the member does not exist, and the case should stop with a status a person can see. A timeout might be transient, and a retry or a wait with an SLA is honest. Swallowing the error and continuing the primary path creates cases that look approved and were never checked.

Service REST is the other direction: Pega exposes an API. That is not a connector. A connector calls out. A service lets someone call in. Mixing the names in a design review is a sign the picture is backwards.

Trace the connector once with a known payload before you bind it to a screen. The clipboard shows the response page. If the page is empty, the failure is the mapping or the error handling, not the section.
