import type { QuizQuestion } from "@/lib/content/types";

/** Correct choice text the review deck can hide until the learner tries to recall it. */
export function reviewAnswer(question: QuizQuestion): string {
  if (question.type === "short_answer") return question.sampleAnswer;
  if (question.type === "multi_select") {
    const wanted = new Set(question.correctChoiceIds);
    return question.choices
      .filter((choice) => wanted.has(choice.id))
      .map((choice) => choice.text)
      .join("; ");
  }
  return question.choices.find((choice) => choice.id === question.correctChoiceId)?.text ?? "";
}
