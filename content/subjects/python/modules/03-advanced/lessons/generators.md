# Generators

A generator produces values one at a time. It does not build the whole list first. That matters when the sequence is long, or when each step waits on I/O.

## yield

```python
def squares(limit):
    n = 1
    while n <= limit:
        yield n * n
        n += 1
```

`squares(3)` does not return `[1, 4, 9]`. It returns a generator. The list appears only if the caller asks for it: `list(squares(3))`. Until then, nothing past the first `yield` has run.

A generator is lazy. The body pauses at `yield` and resumes when the caller asks for the next value. After the function returns, the generator is finished. Asking again raises `StopIteration`, which a `for` loop treats as the end.

## When not to

If the caller needs the length, a sort, or a second pass, build a list. A generator can be walked once. Saving it and walking it twice yields nothing the second time.

Do not use a generator for a side effect you need to have finished. `yield` pauses. If the caller never iterates, the body never runs. A function that must write a file should write the file, not `yield` and hope.

## Worked example

A log reader should not load a multi-gigabyte file into a list.

```python
def error_lines(lines):
    for line in lines:
        if line.startswith("ERROR"):
            yield line.rstrip("\n")
```

`list(error_lines(["INFO ok\n", "ERROR disk\n"]))` is `["ERROR disk"]`. The input lines are not copied into a second list of every line. Only the errors are produced, and only when asked for.

## Try this

Write `upto(n)` so it yields `0, 1, ..., n-1` and does not build a list inside the function. Then take the quiz.
