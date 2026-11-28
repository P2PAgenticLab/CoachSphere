# Typing practice

A type annotation is a claim the checker can test. Annotate the arguments and the return value of a function another module calls. Inside a tiny local variable, a claim that restates the assignment adds noise. On the boundary, the claim prevents a caller from passing a string where a count belongs.

`Any` is an escape. Use it when a value really can be anything, and say why. Do not use it to quiet an error you do not understand. A list of scores is `list[int]`, not `Any`. A missing score is `int | None`, not a sentinel you hope nobody adds.

`cast` is the same kind of escape. If you cast, the next line should be the reason the checker cannot see. A cast with no reason is a silenced error. Fix the type, or narrow it with a check the checker understands.

Run the checker in the same job as the tests. A green test suite with the checker turned off does not make the annotations true. The annotation and the runtime have to agree: a function annotated to return `int` must not return `None` for a missing score unless the annotation says so.

### Try this

Annotate one function that crosses a module boundary. Name one place you will not use Any, and say what the precise type is.
