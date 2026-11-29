---
name: agentic-learning-app-builder
description: >-
  use this when building an agentic training/learning app: skills taxonomy, role
  mapping, learner intake interview, gap analysis, sprint-based plans, tutoring,
  quizzes, progress.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Agentic learning app builder

Goal: build a training and learning product that interviews the learner, maps a target role to a skills taxonomy, plans sprints, teaches, tests, and tracks progress — including a working path with no LLM key.

## 1. Skills taxonomy and role maps
- Each skill has an id, area, description, prerequisites, and proficiency levels (for example beginner, intermediate, senior, architect/principal, research) with observable criteria at each level.
- Map roles to required skills and target levels (for example Pega BSA, Python developer, AI engineer). Keep the taxonomy in data files the backend loads, with schema validation and tests.
- Lesson days, checkpoints, and exams should be distinct; learners should not have to pick internal content folders.

## 2. Intake, gap analysis, and plans
- Intake asks for target role, years of experience, technologies, and level in each, plus hours available and any deadline. Keep it conversational and short (about 5–8 questions), adaptive to answers.
- Compare current skills to the role profile and show the gaps in plain language.
- Generate a 4-week plan as 1-week sprints (with a 2-week option). Each sprint has a goal, a daily plan, linked lessons and quizzes, practice or a mini project, and a checkpoint.
- A full month can end in a named certificate only after the stated requirements are met. Advanced months unlock after the first-month certificate.

## 3. Tutoring, quizzes, and evaluation
- A learning session plus a short quiz (for example 10 questions) is the daily loop. Grade objectively when there is an answer key; use a rubric for open work and interview answers.
- Mentors or graders can attach feedback the learner can see on a dashboard.
- Recalibrate the next sprint from checkpoint results rather than blindly advancing.

## 4. Progress, accounts, and demo mode
- Learners have their own login. Persist progress in a real database in production; a local file database is only for development.
- A dashboard shows daily and sprint progress, quiz results, mentor feedback, and certificates.
- Demo mode must complete intake, plan, quiz, and certificate-check flows with fixture content when no LLM key is configured.

## Learning-science bar
- Prefer spaced practice, retrieval practice (quizzes), worked examples, and feedback close to the attempt. Avoid content that only restates a page with no check for understanding.
- Hide the correct answer until the learner asks for it, then allow the grade. Showing the answer beside the prompt lets the learner skip the attempt.
- Put the count of items due today on the screen the learner already opens, and link it to the practice deck.
- After a graded miss, link to the practice deck from the score. After a review grade, say when that item returns. Do not claim either sentence is a measured gain.
- Open the practice list on the due items. Do not hide them behind an extra click. Show the explanation only after the learner has tried to recall the answer.
- From the screen where the learner is studying, link to the practice deck and show how many items are due.
- A mentor note needs the task and the result before it is saved. An empty form is not feedback.
- Today's planned task should be a link from the dashboard, not only a label.
- A new lesson has one worked example and then a ten-question quiz. When the learner asks for the example, quote that section from the open page and say it is not the quiz key. If the page has no such section, say so. Do not claim a measured gain unless you measured one.
- When a lesson has a worked example, the plan says to read it before the quiz. That sentence is on the screen, next to the lesson link. Do not hide the instruction behind the link.
- Quiz the failure the page warns about, not only the happy definition. A functions page asks what a shared default list does. A data-model page asks why a comma-separated field fails a report.
- Name the decision the learner will mix up. Routing is a work queue versus a worklist, and Get Next Work does not choose the route. A comprehension returns a new collection, and a side effect stays in a loop.

## Output
Taxonomy and role maps, intake and plan contracts, quiz and grading rules, dashboard fields, and tests for plan structure and the no-key demo path.
