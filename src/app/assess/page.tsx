"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/auth/client";

const ROLE_LABELS: Record<string, string> = {
  "pega-bsa": "Pega BSA",
  "pega-csa": "Pega CSA",
  "python-backend": "Python backend",
  behavioral: "Behavioral",
};

type AttemptSummary = {
  id: string;
  status: string;
  scorePercent: number | null;
  passed: boolean;
  late: boolean;
  submittedAt: string | null;
};

type Assessment = {
  id: string;
  role: string;
  title: string;
  timeLimitMinutes: number;
  passPercent: number;
  questionCount: number;
  latestAttempt: AttemptSummary | null;
};

type Choice = { id: string; text: string };
type Question = { id: string; type: string; prompt: string; choices?: Choice[] };

type Paper = {
  attemptId: string;
  assessmentId: string;
  title: string;
  passPercent: number;
  deadline: string;
  questions: Question[];
};

type QuestionResult = { id: string; type: string; score: number; correct: boolean; explanation: string };
type Verdict = {
  scorePercent: number;
  passPercent: number;
  passed: boolean;
  late: boolean;
  results: QuestionResult[];
};

function secondsLeft(deadline: string): number {
  return Math.max(0, Math.round((new Date(deadline).getTime() - Date.now()) / 1000));
}

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default function AssessPage() {
  const [assessments, setAssessments] = useState<Assessment[] | null>(null);
  const [paper, setPaper] = useState<Paper | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async (): Promise<Assessment[] | null> => {
    const response = await apiFetch("/v1/assessments");
    if (response.status === 401) throw new Error("Sign in to take an assessment.");
    if (!response.ok) throw new Error("The assessments could not be loaded.");
    const body = (await response.json()) as { assessments: Assessment[] };
    return body.assessments;
  }, []);

  useEffect(() => {
    load()
      .then((items) => {
        if (items) setAssessments(items);
      })
      .catch((reason: Error) => {
        setError(reason.message);
        setAssessments([]);
      });
  }, [load]);

  useEffect(() => {
    if (!paper || verdict) return;
    const timer = setInterval(() => setRemaining(secondsLeft(paper.deadline)), 500);
    return () => clearInterval(timer);
  }, [paper, verdict]);

  async function start(assessmentId: string) {
    setError("");
    const response = await apiFetch(`/v1/assessments/${assessmentId}/start`, { method: "POST" });
    if (!response.ok) {
      setError("The assessment could not be started.");
      return;
    }
    const body = (await response.json()) as Paper;
    setPaper(body);
    setAnswers({});
    setVerdict(null);
    setRemaining(secondsLeft(body.deadline));
  }

  async function submit() {
    if (!paper) return;
    const response = await apiFetch(`/v1/assessments/${paper.assessmentId}/submit`, {
      method: "POST",
      body: JSON.stringify({ attempt_id: paper.attemptId, answers }),
    });
    if (!response.ok) {
      setError("The assessment could not be submitted.");
      return;
    }
    const body = (await response.json()) as Verdict;
    setVerdict(body);
  }

  function closePaper() {
    setPaper(null);
    setVerdict(null);
    setAnswers({});
    setRemaining(null);
    load()
      .then((items) => {
        if (items) setAssessments(items);
      })
      .catch((reason: Error) => setError(reason.message));
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Candidate assessment</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight">Timed assessment</h1>
      <p className="mt-3 text-muted">
        One paper per profile. The clock is the server&apos;s, the key never leaves the server, and a paper handed in
        late is scored but cannot pass.
      </p>
      {error ? <p className="mt-4 text-sm text-bad">{error}</p> : null}

      {!paper ? (
        assessments === null ? (
          <p className="mt-6 text-sm text-muted">Loading the assessments.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {assessments.map((assessment) => (
              <li key={assessment.id} className="rounded-2xl border border-line bg-card px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{assessment.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {ROLE_LABELS[assessment.role] ?? assessment.role} · {assessment.questionCount} questions ·{" "}
                      {assessment.timeLimitMinutes} minutes · pass at {assessment.passPercent} percent
                    </p>
                    {assessment.latestAttempt?.status === "submitted" ? (
                      <p className="mt-1 text-sm">
                        Latest: {assessment.latestAttempt.scorePercent} percent —{" "}
                        {assessment.latestAttempt.passed ? "Passed" : "Not yet"}
                        {assessment.latestAttempt.late ? " (late)" : ""}
                      </p>
                    ) : assessment.latestAttempt ? (
                      <p className="mt-1 text-sm">An attempt is already open. Start picks it up where it stands.</p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    className="rounded-full bg-spruce px-5 py-2.5 font-semibold text-paper"
                    onClick={() => void start(assessment.id)}
                  >
                    {assessment.latestAttempt?.status === "in_progress" ? "Resume" : "Start"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )
      ) : (
        <section className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl tracking-tight">{paper.title}</h2>
            {!verdict && remaining !== null ? (
              <p className={`text-sm font-semibold ${remaining === 0 ? "text-bad" : ""}`} aria-live="polite">
                {remaining > 0 ? `${formatClock(remaining)} left` : "Time is up — the paper will be marked late."}
              </p>
            ) : null}
          </div>

          {!verdict ? (
            <form
              className="mt-6 space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                void submit();
              }}
            >
              {paper.questions.map((question, index) => (
                <fieldset key={question.id} className="rounded-2xl border border-line bg-card px-4 py-3">
                  <legend className="px-1 text-sm font-semibold">
                    {index + 1}. {question.prompt}
                  </legend>
                  {question.type === "multiple_choice" ? (
                    <div className="mt-2 space-y-2">
                      {question.choices?.map((choice) => (
                        <label key={choice.id} className="flex items-start gap-2 text-sm font-normal">
                          <input
                            type="radio"
                            name={question.id}
                            value={choice.id}
                            checked={answers[question.id] === choice.id}
                            onChange={(event) =>
                              setAnswers((current) => ({ ...current, [question.id]: event.target.value }))
                            }
                            className="mt-1"
                          />
                          <span>{choice.text}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <textarea
                      value={answers[question.id] ?? ""}
                      onChange={(event) =>
                        setAnswers((current) => ({ ...current, [question.id]: event.target.value }))
                      }
                      rows={3}
                      className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm font-normal"
                    />
                  )}
                </fieldset>
              ))}
              <div className="flex gap-3">
                <button type="submit" className="rounded-full bg-spruce px-5 py-2.5 font-semibold text-paper">
                  Submit the paper
                </button>
                <button
                  type="button"
                  className="rounded-full border border-line px-5 py-2.5 font-semibold"
                  onClick={closePaper}
                >
                  Leave it for now
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-6">
              <div className="rounded-2xl border border-line bg-card px-4 py-3">
                <p className="font-serif text-2xl">
                  {verdict.scorePercent} percent — {verdict.passed ? "Passed" : "Not yet"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  The pass bar is {verdict.passPercent} percent.
                  {verdict.late ? " This paper arrived after the deadline, so it cannot pass." : ""}
                </p>
              </div>
              <ul className="mt-4 space-y-3">
                {verdict.results.map((result, index) => {
                  const question = paper.questions.find((item) => item.id === result.id);
                  return (
                    <li key={result.id} className="rounded-2xl border border-line bg-card px-4 py-3 text-sm">
                      <p className="font-semibold">
                        {index + 1}. {question?.prompt}
                      </p>
                      <p className="mt-1">
                        {result.correct ? "Full marks." : result.score > 0 ? "Part marks." : "No marks."}
                      </p>
                      <p className="mt-1 text-muted">{result.explanation}</p>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                className="mt-6 rounded-full border border-line px-5 py-2.5 font-semibold"
                onClick={closePaper}
              >
                Back to the assessments
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
