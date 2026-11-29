# Functions and return

A function is a named piece of work. You give it arguments. It gives you a return value. The rest of the program should not have to know how the work was done.

## Parameters and return

```python
def passing_count(scores, bar=80):
    count = 0
    for score in scores:
        if score >= bar:
            count += 1
    return count
```

`scores` is required. `bar` has a default, so `passing_count([70, 90])` uses 80. A function with no `return` gives back `None`. That is not the same as returning 0. If the caller will do arithmetic, return a number on every path, including the empty list.

Do not use a list or a dict as a default argument. The default is created once, and later calls share it. Use `None` and build the list inside the function.

## Names and side effects

A function that returns a value should not also print that value. Printing is a side effect. The caller can print. Tests can assert the return value. They cannot assert a print they never captured.

Keep the name a verb. `passing_count` says what comes back. `do_stuff` does not.

## Worked example

A port parser should return an int or `None`, and it should not print.

```python
def parse_port(text, default=None):
    try:
        return int(text)
    except ValueError:
        return default
```

`parse_port("8080")` is `8080`. `parse_port("north")` is `None`. `parse_port("north", default=80)` is `80`. The quiz asks you to say what a missing `return` gives back, not to paste this function.

## Try this

Write `clamp(value, low, high)` so the result stays inside the inclusive range, and return `low` when `value` is below it. Then take the quiz.
