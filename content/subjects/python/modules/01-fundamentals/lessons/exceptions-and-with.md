# Exceptions and with

A Python program should fail on the error it understands and keep going only when that failure is expected. `try` marks the lines that might fail. `except` names the error you are willing to handle. `with` is how you close a file even when those lines fail.

## Catch the narrow error

`int("8080")` returns a number. `int("north")` raises `ValueError`. That is not a bug in `int`. The text was not a number.

```python
def read_port(text: str) -> int | None:
    try:
        port = int(text)
    except ValueError:
        return None
    else:
        return port
```

`else` runs only when the `try` block did not raise. Use it for the success path so it is not mixed into the `except`.

A bare `except:` or `except Exception:` also catches mistakes you wanted to see, such as a misspelled name. Catch `ValueError` when the problem is bad text. Let other errors crash the program so you can fix them.

## finally and with

`finally` runs whether the `try` succeeded or failed. That is the old way to close a file. `with` is the same promise in one line. When the block ends, or when it raises, the file closes.

```python
def first_line(path: str) -> str:
    with open(path, encoding="utf-8") as handle:
        return handle.readline().rstrip("\n")
```

You do not call `close()` yourself. The file object’s `__exit__` does that. Use `with` for files, locks, and database connections. Do not use exceptions as a normal loop exit. A `for` loop already stops.

## Worked example

A small service reads a port from an environment string. Bad text should become a clear `None`, not a stack trace the caller did not expect. A missing file should still close the handle.

```python
def load_setting(path: str) -> int | None:
    try:
        with open(path, encoding="utf-8") as handle:
            text = handle.read().strip()
        return int(text)
    except FileNotFoundError:
        return None
    except ValueError:
        return None
```

`FileNotFoundError` means the path is missing. `ValueError` means the file was there and the text was not a number. Two narrow handlers. The `with` still closes the file if `read` fails.

## Try this

Change `load_setting` so a non-numeric file returns `None` and prints nothing. Then ask the lesson coach for a worked example, and take the quiz. The quiz asks you to name the narrow error, not to paste this function.
