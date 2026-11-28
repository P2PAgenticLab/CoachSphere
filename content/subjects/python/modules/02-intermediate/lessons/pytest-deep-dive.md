# Pytest deep dive

pytest discovers functions whose names start with `test_`. Discovery is not a test. A useful test calls the function with an input and asserts the expected result. A test that only checks that nothing raised is weak: the function can return the wrong count and the test still passes.

A fixture builds shared setup once. Use it for the sample scores, the temporary path, or the client. Do not hide the expected answer inside the fixture. The assert stays in the test, next to the input, so a reviewer can see both.

Parametrize the cases that share the same assertion. One test function, three inputs, three expected counts. Do not copy the test three times and change a number in the middle. Mark a case that is not ready with a skip reason you can read. A silent skip hides a gap.

Keep the test independent. It should not need another test to have run first, and it should not write a file the next test has to clean up by luck. If the code only passes when a private import path is set by hand, the package is not what the test imported.

### Try this

Write one test that asserts a count, and name the fixture that builds the input. Say what you will not accept as a passing test.
