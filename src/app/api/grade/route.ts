import { z } from "zod";
import { resolveAiConfig } from "@/lib/ai/config";
import { loadLesson } from "@/lib/content/load";
import { gradeShortAnswer } from "@/lib/grading/ai-grade";
import { gradeQuiz, type GradeResult } from "@/lib/grading/grade";

const bodySchema = z.object({
  subjectId: z.string().min(1),
  lessonId: z.string().min(1),
  answers: z.record(z.string(), z.string()),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "Send a JSON body." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "Subject, lesson, and answers are required." }, { status: 400 });
  }

  const lesson = loadLesson(parsed.data.subjectId, parsed.data.lessonId);
  if (!lesson) {
    return Response.json({ error: "That lesson does not have a quiz." }, { status: 404 });
  }

  const config = resolveAiConfig();
  const model = config.mode === "live" ? config.model : null;
  const graded = gradeQuiz(lesson.quiz, parsed.data.answers);
  const results: GradeResult[] = [];

  for (const question of lesson.quiz.questions) {
    const heuristic = graded.results.find((result) => result.questionId === question.id);
    if (!heuristic) continue;
    if (question.type === "short_answer" && model) {
      results.push(await gradeShortAnswer(question, parsed.data.answers[question.id] ?? "", model));
    } else {
      results.push(heuristic);
    }
  }

  const correct = results.filter((result) => result.correct).length;
  const total = results.length;

  return Response.json({
    results,
    correct,
    total,
    passed: total > 0 && correct / total >= 2 / 3,
    grader: model ? "model" : "heuristic",
  });
}
