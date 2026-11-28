# First Python programs

A Python program is a file of statements the interpreter runs from top to bottom. Names point at objects. You do not declare the type up front. You still have to know the type, because adding a string to a number fails at runtime, not when you save the file.

Integers, floats, strings, and booleans cover the scalars. None is the absence of a value, and it is not the same as zero or an empty string. Use None when something was not found. Use a default you can explain when an empty collection is the honest answer.

Lists keep order and allow duplicates. Dicts map a key to a value. Sets hold unique items. If you are checking membership of a large collection of ids, a set is the honest structure. If you need the first, the last, and the order they arrived, a list is the honest structure. Reaching for a list because it was first in the tutorial is how a lookup becomes a loop.

If, elif, and else choose a path. A for loop walks an iterable. A while loop runs until a condition fails, and it is the one that becomes infinite when you forget to change the condition. Range is for counts. Iterating the list itself is for items.

A function takes arguments and returns a value. Print is not a return. If the caller needs the result, return it. If the function only prints, the caller cannot test it without capturing stdout. Keep the function small enough that its name is the comment.

Exceptions are how you stop when the input is wrong. A bare except that passes hides the bug. Catch the error you expect, or let it crash so you can see it.

The standard library is part of the language. Read a file path with pathlib when you are ready for files. This lesson stops at functions and collections so the next one can add objects, files, and tests without rushing the basics.
