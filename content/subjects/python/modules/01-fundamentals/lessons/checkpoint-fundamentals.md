# Checkpoint: fundamentals

You have a list of quiz scores, each an integer from 0 to 100. You need the number of scores that are at least 70, and you need to ignore a score that is missing.

Missing is None, not zero. Zero is a real, failing score. The function's caller will print the count. The function itself returns the count.

Walk the list. For each item, skip None and add one when the integer is at least 70. A set would drop duplicates and lose the fact that two people can score 80. A dict is the wrong shape because there is no key, only a sequence of attempts. A while loop is unnecessary because the list already has an end. Return the integer count. Do not print it inside the function, and do not turn a missing score into zero before you count, because that would treat "not taken" as a failure.

A reviewer should be able to check three things without running the program: the scores live in a list, None is skipped, and the function returns the count of scores that are at least 70. If the answer only repeats the lesson title, it does not meet that bar.

### Try this

Name the collection the scores live in, what you skip, and what the function returns. Write the def line and the return idea in words if you are not ready for a full body. Do not import a library. Do not read a file.

Review rule: write the choice, the reason, and what you will not do. A reviewer should be able to check the answer without opening the product. Repeating the lesson title is not an answer.
