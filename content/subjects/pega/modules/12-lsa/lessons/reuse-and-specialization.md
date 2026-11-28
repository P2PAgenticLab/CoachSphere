# Reuse and specialization

A lead system architect review starts with the layer, not the screen. An enterprise application owns the rules other applications must share: a case type that is the pattern, a data page that is the source of a party, a decision table that encodes a policy more than one product uses. A implementation application owns the rules that exist only for one product. If the shared rule is copied into the implementation, the next product will copy it again and the policy will drift.

Pattern inheritance is the "is a" relationship. A claim case that is a case can use the stages and data pages defined on the pattern. Directed inheritance is the "also uses" relationship, often to a utility class. Use pattern inheritance when the child is a kind of the parent. Use directed inheritance when you need a helper and the class is not that kind of thing. Mixing them up is how a rule resolves to a parent you did not mean.

Circumstance a rule when one property, such as a country or a product line, needs a different version and the base rule should remain. Do not circumstance a rule to avoid giving it a name. A circumstanced rule that nobody can explain in one sentence is a candidate to be a separate case or a decision table instead.

Ruleset order is the other half of reuse. The enterprise ruleset sits above the implementation ruleset so a local rule can override on purpose. A local rule that overrides by accident, because it was created in the wrong ruleset, is a review finding. The application definition lists the rulesets. That list is the contract. A branch ruleset is for the change in flight, not for the rule you intend to keep.

Specialization should be visible. If only one case type needs an extra stage, add it on that case, and leave the pattern alone. If three case types need it, move it up. The LSA question is always "who else must follow this." If the answer is everyone, the rule does not belong in the implementation layer.

### Try this

Name one rule that belongs in the enterprise layer and one difference that should stay a circumstance or a local stage.
