# Testing data pipelines

A pipeline test is a small input with a known output. Three orders, one of them late, and you know the mart should have two customers or three. Write that expected table in the test. Do not assert that the function returned something. Assert the grain and the number.

The fixture should not be the production warehouse. Pass a frame or a temporary table. If the test needs a secret to connect, it is an integration check, not the unit you run on every edit. Name which one you are writing.

A schema test checks names and types. A grain test checks that one key appears once. You need both. A schema test stays green when you double the rows. A grain test stays green when you rename a column the report still needs. Run them together.

When the pipeline is incremental, the test runs twice on the same fixture. The second run is the replay. The count must stay the same. If it grows, the watermark or the merge key is wrong.

Keep the failure message specific. 'expected 2 customers, saw 3' is a review. 'assertion failed' is a puzzle. The next person should see the key that was duplicated.

### Try this

Write a fixture of three rows, the expected customer count, and the assertion you would fail on a replay.
