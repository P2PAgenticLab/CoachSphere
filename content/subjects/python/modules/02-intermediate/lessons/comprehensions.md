# Comprehensions

A comprehension builds a new list or dict in one expression. It is a loop that returns a collection. It is not a place to print, write a file, or change the input.

## List comprehensions

```python
def squares(nums):
    return [n * n for n in nums]
```

`squares([1, 2, 3])` is `[1, 4, 9]`. An empty input is an empty list. The original `nums` is unchanged.

A filter keeps some items:

```python
def passing(scores, bar=80):
    return [score for score in scores if score >= bar]
```

Read it as "the score, for each score, if it clears the bar." If you need the index too, a comprehension is often the wrong tool. Use a plain loop.

## Dict comprehensions

A dict comprehension builds a mapping. The key must be unique. Later duplicates overwrite earlier ones, the same as assigning the key twice.

```python
def by_name(rows):
    return {row["name"]: row["id"] for row in rows}
```

Do not use a comprehension for a side effect. If the point is to call a function on each item and ignore the result, write a `for` loop. A comprehension that exists only to append to some other list is a loop wearing a costume.

## Worked example

A small report needs the ports that parsed, and a map from name to port.

```python
def ready_ports(rows):
    parsed = [int(row["port"]) for row in rows if row["port"].isdigit()]
    named = {row["name"]: int(row["port"]) for row in rows if row["port"].isdigit()}
    return parsed, named
```

`ready_ports([{"name": "web", "port": "8080"}, {"name": "bad", "port": "north"}])` gives `([8080], {"web": 8080})`. The bad row is dropped by the filter. Nothing is printed.

## Try this

Write `labels(scores)` so each score of 80 or more becomes `"pass"` and the rest become `"retry"`, using one list comprehension. Then take the quiz.
