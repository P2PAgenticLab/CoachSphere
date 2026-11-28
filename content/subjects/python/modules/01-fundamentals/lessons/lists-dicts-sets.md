# Lists, dicts, and sets

A list keeps order and allows duplicates. Use it when the first item, the last item, and the arrival order matter. A dict maps a key to a value. Use it when you look something up by name. A set holds unique items. Use it when the question is whether an id is present, not where it sat in line.

None is still not zero. A missing score is None. A score of zero is a real attempt. Do not drop zero because it looks empty, and do not treat a missing score as a number you can add.

Membership in a long list of ids walks the list. Membership in a set does not ask you to write that walk. If you only need to know whether you have seen an id, the set is the honest structure. If you need the order they arrived, the list is the honest structure.

A function that counts passing scores should take the collection, skip what is missing, and return the count. Print is still not a return. The caller can print. The function gives back a number a test can assert.

Pick the collection on purpose, name why, and say what you will not use. A reviewer should be able to check that sentence without running the program.
