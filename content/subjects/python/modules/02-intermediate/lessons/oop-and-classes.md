# Objects and classes

A class is a name for one responsibility. If you cannot finish the sentence "this object is the thing that…", the class is doing two jobs. Split it. A method belongs on the object that owns the data it changes.

Pass collaborators in. A class that constructs its own database client, its own clock, and its own mailer cannot be tested without those systems. The initializer receives them. The method uses them. A test passes a stand-in and asserts the result.

Do not store a secret on the instance next to the domain data. A connection or a token is a collaborator, not a field you print. `__repr__` should help a developer, and it should not include a password.

Inheritance is for a real substitution. If the subclass cannot stand in for the parent without a surprise, use a collaborator instead of a subclass. A deep tree of empty classes is not a design.

### Try this

Name the one responsibility of the class and the collaborator you will pass in. Say what you will not store on the instance.
