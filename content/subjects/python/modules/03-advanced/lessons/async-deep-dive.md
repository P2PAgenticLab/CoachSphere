# Async deep dive

Async is for waiting. A network call, a database round trip, and a file read spend most of their time waiting. `async def` and `await` let the event loop do other work during that wait. They do not make a CPU calculation faster.

The loop is one thread. A blocking call, such as `time.sleep` or a library that reads the network without await, freezes every other task. If the library is blocking, run it in a thread with `asyncio.to_thread` and await that. Do not pretend a blocking call is async by adding `async` to the signature and then calling it without await.

Gather independent waits with `asyncio.gather`. Do not gather tasks that must run in order, and do not gather a task that shares a mutable list unless you know the steps do not interleave. A timeout belongs on the wait: `asyncio.wait_for`. When it fires, cancel the task and record that the call did not finish. An empty result is not a successful response.

Test the coroutine by awaiting it. A test that calls an async function and forgets to await it passes while the body never runs. pytest-asyncio, or a small `asyncio.run` in a sync test, is the bar.

### Try this

Name one call you will await, one blocking call you will move off the loop, and what a timeout should record.
