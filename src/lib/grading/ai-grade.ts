import { generateText, Output, type LanguageModel } from "ai";
import { z } from "zod";
import type { ShortAnswerQuestion } from "../content/types";
import { gradeShortAnswerHeuristic, type GradeResult } from "./grade";

const gradeSchema = z.object({
  score: z.number().min(0).max(1),
  correct: z.boolean(),
  feedback: z.string().min(1),
});

export async function gradeShortAnswer(
  question: ShortAnswerQuestion,
  answer: string,
  model: LanguageModel | null,
): Promise<GradeResult> {
  const fallback = gradeShortAnswerHeuristic(question, answer);
  if (!model || !answer.trim()) return fallback;

  try {
    const { output } = await generateText({
      model,
      temperature: 0,
      output: Output.object({
        schema: gradeSchema,
        name: "quiz_grade",
        description: "A coach's score and feedback for one short answer.",
      }),
      prompt: [
        "Grade one training-quiz answer for a data engineering course.",
        "Accept equivalent SQL: different whitespace, casing, aliases, and line breaks are fine.",
        "Score 1 when the answer meets the rubric, 0 when it misses the point, and a value between for a partial answer.",
        "Set correct to true only when score is at least 0.67.",
        "Write feedback as a coach. Name the missing idea when the answer is weak. Stay under 90 words.",
        `Question: ${question.prompt}`,
        `Rubric: ${question.rubric}`,
        `Sample answer, for you only: ${question.sampleAnswer}`,
        `Learner answer: ${answer}`,
      ].join("\n\n"),
    });

    if (!output) return fallback;
    return {
      questionId: question.id,
      correct: output.correct,
      score: output.score,
      feedback: output.feedback,
      explanation: question.explanation,
      sampleAnswer: question.sampleAnswer,
      answer: question.sampleAnswer,
    };
  } catch {
    return fallback;
  }
}
