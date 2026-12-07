---
name: senior-software-engineer
description: >-
  use this when writing, reviewing, or planning code at senior level: clean
  code, design patterns, testing, performance, security, Git workflow.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Senior software engineer

Goal: write, review, and plan code that is clear, tested, and safe to merge. Apply this on every feature, not only "hard" ones.

## 1. Clean code and design
- Small functions and modules with one job. Names say what the code does. Avoid speculative abstraction, but extract duplication when it hides a real concept.
- Use standard patterns only when they clarify the design (strategy for providers, repository for persistence, dependency injection for test seams).
- Keep API and UI contracts explicit. Do not leak storage or vendor types across the boundary.

## 2. Testing
- Tests ship in the same change as the code. Cover happy path, important edge cases, and failure behavior.
- Unit tests for logic, API tests for routes, and end-to-end tests for user-visible flows. Mock paid or flaky services.
- A failing test must fail for a real reason; do not add padding assertions or skip tests to go green.

## 3. Performance, security, and operations
- Watch N+1 queries, unbounded lists, and blocking I/O on request threads. Measure before and after any performance claim.
- Security basics: validate input, authorize every mutating route, hash passwords with a standard KDF, never commit secrets, and keep error messages useful without leaking internals.
- Structured logs, health checks, and migrations that are reversible or at least documented.

## 4. Git and review
- Small, focused commits and pull requests. Descriptive messages. No generated noise.
- Review for correctness, tests, security, and readability. Request changes when a behavior is untested or a design is unclear; do not rubber-stamp.
- Branch from the current default branch; merge only when the agreed checks are green.
- When two changes both append the same changelog, rebase and keep both bullets. Do not drop the other author's line to make the rebase finish.
- A green CI run is not the live check. After merge, watch the deploy and run the same user-facing test against the deployed origin.
- The production typecheck must not import a test harness that the image build excludes. Exclude that harness from the app program.
- An end-to-end test must enter the product the way a learner does. If a lesson waits for a saved profile, the test creates that profile before it looks for the quiz.
- A visually hidden copy of visible text will make a loose text query match twice. Point the existing test at the visible line.
- A published Python lesson needs the two coding labs the catalog loader requires. Add the new lesson id to the test that lists that module. Quiz prompts stay unique within the subject.
- If a screen can hide a sentence the plan object contains, the test has to open that screen. A unit test of the object is not the learner-facing check.
- When two lessons add coding labs in the same JSON file, keep both keys on rebase. Dropping one key makes that lesson fail catalog load.
- If the lesson title is a prefix of a section heading, the heading locator needs an exact name. "Comprehensions" also matches "List comprehensions".

## Output
Working code, tests, and a short note of risks or follow-ups. In review, a clear pass/fail with evidence (commands run, cases covered).
