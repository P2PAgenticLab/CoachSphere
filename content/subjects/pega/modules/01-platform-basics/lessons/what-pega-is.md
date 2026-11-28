# What the Pega platform is

Pega is a platform for work that has a life: a claim, a loan, an onboarding, a service request. That unit of work is a case. The application is not a single program you compile. It is a set of rules. A rule is a versioned definition: a case type, a decision, a UI section, a connector, an activity. At runtime Pega picks the rule that matches the class, the ruleset, and the circumstances.

Rules live in rulesets. A ruleset has versions. A change you want to ship is a ruleset version, not a folder of files you hope someone copied. The application record lists the ruleset stack. The order of that stack is the order of override: a rule in a higher ruleset version wins over the same name lower in the stack. If you cannot say which ruleset a change belongs in, you are not ready to build it.

Two studios matter on day one. App Studio is the guided surface for case types, data, and channels. Dev Studio is where a system architect opens the rule itself, the class, the tracer, and the clipboard. You start in App Studio so the case shape stays coherent. You drop to Dev Studio when the guardrail-friendly option does not exist, and you say why.

The class hierarchy is how rules inherit. Work classes sit under the application work pool. Data classes hold data types. When a rule is not found on the class you are running, Pega walks the pattern. That is why a rule built on the wrong class "works on my case" and disappears on the next case type.

Guardrails are the platform's design rules: build for change, leave business policy in decisions and declare expressions, and do not hide policy in a long activity because an activity was the first tool you found. A Pega delivery is judged on whether the next consultant can find the policy without a treasure hunt.

You do not need every rule type memorized. You do need the sentence: a case is the work, a rule is the definition, a ruleset is the package, and the studio you choose is part of the design.
