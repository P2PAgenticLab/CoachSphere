"use client";

import { useState } from "react";
import { apiBase } from "@/lib/auth/client";

const ROLES = [
  { id: "pega-bsa", label: "Pega BSA" },
  { id: "pega-csa", label: "Pega CSA" },
  { id: "python-backend", label: "Python backend" },
  { id: "behavioral", label: "Behavioral" },
];

type Question = { id: string; prompt: string };
type Result = { id: string; correct: boolean; feedback: string };

export default function InterviewPage() {
  const [role, setRole] = useState("pega-bsa");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Result[] | null>(null);
  const [error, setError] = useState("");

  async function load(nextRole: string) {
    setRole(nextRole);
    setResults(null);
    setError("");
    const response = await fetch(`${apiBase()}/v1/interview/${nextRole}`);
    if (!response.ok) {
      setError("That interview is not available.");
      return;
    }
    const body = (await response.json()) as { questions: Question[] };
    setQuestions(body.questions);
    setAnswers({});
  }

  async function submit() {
    const response = await fetch(`${apiBase()}/v1/interview/${role}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (!response.ok) {
      setError("The interview could not be scored.");
      return;
    }
    const body = (await response.json()) as { results: Result[] };
    setResults(body.results);
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Interview readiness</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight">Mock interview</h1>
      <p className="mt-3 text-muted">Three roles. The rubric scores your answer with no model key.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {ROLES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-semibold ${role === item.id ? "bg-spruce text-paper" : "border border-line"}`}
            onClick={() => void load(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {questions.length ? (
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
        >
          {questions.map((question) => (
            <label key={question.id} className="block text-sm font-semibold">
              {question.prompt}
              <textarea
                value={answers[question.id] ?? ""}
                onChange={(event) => setAnswers((current) => ({ ...current, [question.id]: event.target.value }))}
                rows={3}
                className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2 font-normal"
              />
            </label>
          ))}
          <button type="submit" className="rounded-full bg-spruce px-5 py-2.5 font-semibold text-paper">
            Score the interview
          </button>
        </form>
      ) : (
        <p className="mt-6 text-sm text-muted">Choose a role to load the questions.</p>
      )}
      {error ? <p className="mt-4 text-sm text-bad">{error}</p> : null}
      {results ? (
        <ul className="mt-6 space-y-3">
          {results.map((result) => (
            <li key={result.id} className="rounded-2xl border border-line bg-card px-4 py-3 text-sm">
              <p className="font-semibold">{result.correct ? "This holds." : "Not yet."}</p>
              <p className="mt-1">{result.feedback}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
