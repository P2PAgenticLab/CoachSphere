# Async, typing, and performance

Async is for waiting. A request that waits on a database or an HTTP call can await and let another request run on the same thread. A tight numerical loop does not get faster because you wrote async. It gets slower, because you added a scheduler and still have one CPU. Use asyncio for I/O. Use a process pool or a simpler loop for CPU.

An async function returns a coroutine. Nothing happens until you await it, or until a runner such as asyncio.run starts it. Forgetting the await is the bug that looks like the function did nothing. A library that offers both a sync and an async client needs you to pick one and stay there. Mixing them in one call stack is how you block the event loop with a sync request and wonder why async did not help.

Types are a second reader. A public function should say what it takes and what it returns. list[int] is not list. int | None says the missing score is allowed. A type checker such as pyright or mypy reads the annotations. It does not run the program. A green checker and a missing test is still an untested program. Types and tests answer different questions.

Performance work starts with a measurement. time.perf_counter around a call, or a profiler, tells you which function is hot. The hot function is rarely the one you find ugly. Change the hot one, measure again, and keep the change only if the number moved. Caching a pure function is fair. Caching a function that reads the clock or the network is a stale bug.

The advanced bar is judgment. Async where you wait. Types on the boundary. A number next to any claim that the code is faster.
