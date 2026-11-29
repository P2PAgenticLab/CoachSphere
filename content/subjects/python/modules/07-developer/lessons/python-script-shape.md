# A script another developer can run

A Python script another developer can run has a function, not only a top-level print. The function takes the input as an argument. The test calls the function. A script that only works if you edit a path inside it is not ready to share.

Bad input fails with a message that names the problem. An empty file, a missing column, a count that cannot be negative. Returning a silent zero teaches the next person to trust a wrong answer.

The happy result is a value, not a print. Print is for the operator. The function returns the count, the rows, or the error string the test asserts. If the test has to scrape stdout, the shape is wrong.

Keep the side effects at the edge. Reading the file and writing the file happen in one place. The function that decides the count does not open the file itself, so the test can pass a string or a list.

Name the command in the README in one line. What you pass, what you get back, and the exit you use when the input is bad. That line is the contract.

### Try this

Write a function that takes a list and returns a count, and say what it returns for an empty list.
