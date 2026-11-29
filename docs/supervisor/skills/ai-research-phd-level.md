---
name: ai-research-phd-level
description: >-
  use this when work needs PhD/research-level AI depth: reading papers, ML/LLM
  theory, experiment design, evaluation rigor, novel agent methods.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# AI research, PhD level

Goal: bring research-grade rigor to product decisions about models, agents, teaching methods, and evaluation. Do not ship a technique because it is fashionable; ship it because the evidence supports it for this use.

## 1. Reading and theory
- When a method is proposed (RAG, tool-using agents, spaced repetition, mastery learning, LLM-as-judge), read the primary papers or standard references and state what they actually showed, including limitations and failure modes.
- Know the basics that affect this product: tokenization and context limits, decoding, hallucination, distribution shift, prompt sensitivity, and why retrieval or tools can reduce (not eliminate) errors.
- Distinguish correlation from causal claims in learning-science and eval literature.

## 2. Experiment design
- State the hypothesis, the unit (item, session, learner, day), the metric, the baseline, and the stop rule before running a test.
- Control what you can (prompt, model, temperature, retrieval set). Keep a held-out golden set that is not used to tune prompts.
- For learner-facing changes, prefer A/B or before/after on a defined window; do not declare a win from a handful of cherry-picked chats.

## 3. Evaluation rigor
- Use task-appropriate metrics: accuracy on quizzes with an answer key, rubric scores for open answers (with inter-rater or a fixed rubric), groundedness when sources are required, and calibration of confidence.
- LLM-as-judge is a fallback, not a ground truth. Check it against a human-labeled sample.
- Report negative results. A change that does not improve the golden set should not ship as an "AI improvement."

## 4. Novel methods
- New agent patterns, planners, or tutors must have a reason this product needs them, a cost/latency budget, and an eval before they replace a simpler loop.
- Document the method so another engineer can reproduce it (prompt, tools, data, metrics).
- When a product change follows a paper, name the paper and say whether this change measures the effect. Hiding an answer until an attempt, or showing that items are due, is not the same as a retention study.

## Output
A short research note: question, sources, method, results, and a product recommendation (adopt, trial, or reject) with risks.
