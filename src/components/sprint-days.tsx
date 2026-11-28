"use client";

import Link from "next/link";
import { useState } from "react";
import type { PublicQuestion } from "@/lib/content/types";
import { apiFetch } from "@/lib/auth/client";
import { dashboardQuizBody, nextDayReview, type SprintDay } from "@/lib/plan/sprint-days";

type GradeBody = {
  correct: number;
  total: number;
  results: { questionId: string; correct: boolean; feedback: string; explanation: string }[];
};

export function SprintDays({ days }: { days: SprintDay[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grades, setGrades] = useState<Record<string, GradeBody>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  if (days.length === 0) return null;

  return (
    <section className="space-y-4">
      <h3 className="font-serif text-2xl">Sprint days</h3>
      {days.map((day) => {
        const grade = grades[day.id];
        return (
          <article key={day.id} className="rounded-2xl border border-line bg-card p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">
              Sprint {day.week} · day {day.day}
            </p>
            <h4 className="mt-1 font-serif text-xl">{day.lessonTitle}</h4>
            <p className="mt-2 text-sm">
              <Link href={day.lessonHref} className="font-semibold text-copper-deep">
                Open the lesson
              </Link>
              {day.course ? (
                <>
                  {" · "}
                  <a href={day.course.url} className="font-semibold text-copper-deep">
                    {day.course.name}
                  </a>
                  <span className="text-muted">
                    {" "}
                    · {day.course.durationHours} hours · {day.course.level}
                  </span>
                </>
              ) : null}
            </p>
            {day.questions.length > 0 ? (
              <form
                className="mt-4 space-y-4"
                onSubmit={async (event) => {
                  event.preventDefault();
                  const response = await fetch("/api/grade", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      subjectId: day.subjectId,
                      lessonId: day.lessonId,
                      answers: Object.fromEntries(
                        day.questions.map((question) => [question.id, answers[`${day.id}:${question.id}`] ?? ""]),
                      ),
                    }),
                  });
                  if (!response.ok) return;
                  const body = (await response.json()) as GradeBody;
                  setGrades((current) => ({ ...current, [day.id]: body }));
                  const schedule = days.map((item) => ({ day: item.day, topic: item.topic, repeated: false }));
                  setNotes((current) => ({
                    ...current,
                    [day.id]: nextDayReview(schedule, day.day, body.correct, body.total).message,
                  }));
                  const posted = await apiFetch("/v1/me/quizzes", {
                    method: "POST",
                    body: JSON.stringify(dashboardQuizBody(day, body.correct, body.total)),
                  });
                  if (posted.ok) setSaved((current) => ({ ...current, [day.id]: true }));
                }}
              >
                {day.questions.map((question, index) => (
                  <QuestionFields
                    key={question.id}
                    dayId={day.id}
                    index={index + 1}
                    question={question}
                    value={answers[`${day.id}:${question.id}`] ?? ""}
                    onChange={(value) => setAnswers((current) => ({ ...current, [`${day.id}:${question.id}`]: value }))}
                    grade={grade?.results.find((result) => result.questionId === question.id)}
                  />
                ))}
                <button type="submit" className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper">
                  Grade today’s quiz
                </button>
              </form>
            ) : (
              <p className="mt-3 text-sm text-muted">This lesson does not have a published quiz yet.</p>
            )}
            {grade ? (
              <p className="mt-3 text-sm">
                {grade.correct} of {grade.total}. {notes[day.id]}
                {saved[day.id] ? " Saved on your dashboard." : ""}
              </p>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}

function QuestionFields({
  dayId,
  index,
  question,
  value,
  onChange,
  grade,
}: {
  dayId: string;
  index: number;
  question: PublicQuestion;
  value: string;
  onChange: (value: string) => void;
  grade?: { correct: boolean; feedback: string; explanation: string };
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">
        {index}. {question.prompt}
      </legend>
      {question.type === "multiple_choice" ? (
        <div className="mt-2 space-y-1">
          {question.choices.map((choice) => (
            <label key={choice.id} className="flex gap-2 text-sm">
              <input
                type="radio"
                name={`${dayId}-${question.id}`}
                checked={value === choice.id}
                onChange={() => onChange(choice.id)}
              />
              {choice.text}
            </label>
          ))}
        </div>
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm"
        />
      )}
      {grade ? (
        <p className="mt-2 text-sm text-muted">
          {grade.feedback} {grade.explanation}
        </p>
      ) : null}
    </fieldset>
  );
}
