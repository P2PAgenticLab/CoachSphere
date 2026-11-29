"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { apiFetch, readToken } from "@/lib/auth/client";
import { useLocale } from "@/lib/i18n/use-locale";
import { translate } from "@/lib/i18n/messages";
import type { PublicLesson } from "@/lib/content/types";
import type { GradeResult } from "@/lib/grading/grade";

type GradeResponse = {
  results: GradeResult[];
  correct: number;
  total: number;
  passed: boolean;
  grader: "model" | "heuristic";
  error?: string;
};

export function QuizPanel({
  lesson,
  onPassed,
}: {
  lesson: PublicLesson;
  onPassed: (result: { correct: number; total: number; passed: boolean }) => void;
}) {
  const locale = useLocale();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<GradeResponse | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const missing = lesson.quiz.some((question) => !answers[question.id]?.trim());
    if (missing) {
      setError("Answer every question before you submit. A blank short answer is still an answer you can type.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId: lesson.subjectId,
          lessonId: lesson.id,
          answers,
        }),
      });
      const body = (await response.json()) as GradeResponse;
      if (!response.ok) {
        setError(body.error ?? "The quiz could not be graded.");
        return;
      }
      setResult(body);
      onPassed({ correct: body.correct, total: body.total, passed: body.passed });
      if (readToken()) {
        const missed = body.results
          .filter((item) => !item.correct)
          .map((item) => {
            const question = lesson.quiz.find((candidate) => candidate.id === item.questionId);
            return {
              question_id: item.questionId,
              lesson_id: lesson.id,
              prompt: question?.prompt ?? item.questionId,
              answer: item.answer || item.sampleAnswer || "",
              explanation: item.explanation,
            };
          });
        if (missed.length > 0) {
          await apiFetch("/v1/me/reviews", {
            method: "POST",
            body: JSON.stringify({ missed }),
          });
        }
      }
    } catch {
      setError("The quiz could not be graded. Check that the app is still running.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl tracking-tight">{translate(locale, "lessonCheck")}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Multiple choice is scored exactly. Short answers are graded by the coach when a model key is set, and by the lesson rubric in demo mode.
        </p>
      </div>
      {lesson.quiz.map((question, index) => {
        const graded = result?.results.find((item) => item.questionId === question.id);
        return (
          <fieldset key={question.id} className="min-w-0 rounded-2xl border border-line bg-card p-4 sm:p-5">
            <legend className="px-1 text-base font-semibold break-words">
              {index + 1}. {question.prompt}
            </legend>
            {question.type === "scenario" ? <p className="mt-3 text-sm leading-6 text-muted">{question.scenario}</p> : null}
            {question.type === "multiple_choice" || question.type === "scenario" ? (
              <div className="mt-3 space-y-2">
                {question.choices.map((choice) => (
                  <label key={choice.id} className="flex gap-3 rounded-xl px-2 py-2 hover:bg-paper">
                    <input
                      type="radio"
                      name={question.id}
                      value={choice.id}
                      checked={answers[question.id] === choice.id}
                      onChange={() => setAnswers((current) => ({ ...current, [question.id]: choice.id }))}
                    />
                    <span>{choice.text}</span>
                  </label>
                ))}
              </div>
            ) : null}
            {question.type === "multi_select" ? (
              <div className="mt-3 space-y-2">
                {question.choices.map((choice) => {
                  const selected = new Set((answers[question.id] ?? "").split(",").filter(Boolean));
                  return (
                    <label key={choice.id} className="flex gap-3 rounded-xl px-2 py-2 hover:bg-paper">
                      <input
                        type="checkbox"
                        value={choice.id}
                        checked={selected.has(choice.id)}
                        onChange={() => {
                          if (selected.has(choice.id)) selected.delete(choice.id);
                          else selected.add(choice.id);
                          const next = [...selected].sort().join(",");
                          setAnswers((current) => ({ ...current, [question.id]: next }));
                        }}
                      />
                      <span>{choice.text}</span>
                    </label>
                  );
                })}
              </div>
            ) : null}
            {question.type === "short_answer" ? (
              <textarea
                value={answers[question.id] ?? ""}
                onChange={(event) =>
                  setAnswers((current) => ({ ...current, [question.id]: event.target.value }))
                }
                rows={5}
                className="mt-3 w-full rounded-xl border border-line bg-paper px-3 py-2 font-mono text-sm"
                aria-label={question.prompt}
              />
            ) : null}
            {graded ? (
              <div className={`mt-3 rounded-xl px-3 py-3 text-sm leading-6 ${graded.correct ? "bg-mist" : "bg-paper-deep"}`}>
                <p className={graded.correct ? "font-semibold text-good" : "font-semibold text-bad"}>
                  {graded.correct ? "This holds." : "Not yet."}
                </p>
                <p className="mt-1">{graded.feedback}</p>
                <p className="mt-2 text-muted">{graded.explanation}</p>
                {graded.sampleAnswer ? (
                  <p className="mt-2">
                    <span className="font-semibold">One strong answer: </span>
                    {graded.sampleAnswer}
                  </p>
                ) : null}
              </div>
            ) : null}
          </fieldset>
        );
      })}
      {error ? <p className="text-sm text-bad">{error}</p> : null}
      {result ? (
        <p className="rounded-2xl bg-spruce px-4 py-3 text-paper" aria-live="polite">
          {result.correct} of {result.total} held.
          {result.passed ? " Lesson marked complete." : " Two of three is the bar. Adjust the weak answers and submit again."}{" "}
          Graded with the {result.grader === "model" ? "live coach" : "lesson rubric"}.
        </p>
      ) : null}
      {result && result.results.some((item) => !item.correct) ? (
        <p className="text-sm">
          <Link href="/reviews" className="font-semibold text-copper-deep">
            {translate(locale, "quizReviewMissed")}
          </Link>
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-copper px-5 py-2.5 font-semibold text-paper disabled:opacity-60"
      >
        {pending ? translate(locale, "quizGrading") : result ? translate(locale, "quizAgain") : translate(locale, "quizGrade")}
      </button>
    </form>
  );
}
