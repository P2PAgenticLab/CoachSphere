"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/auth/client";

const ROLES = [
  ["pega-bsa", "Pega BSA"],
  ["pega-csa", "Pega CSA"],
  ["pega-cssa", "Pega CSSA"],
  ["pega-lsa", "Pega LSA"],
  ["python-developer", "Python developer"],
  ["backend-api-engineer", "Python backend"],
  ["ai-engineer", "AI engineer"],
  ["cloud-devops-engineer", "Cloud/DevOps"],
  ["data-engineer", "Analytics engineer"],
] as const;

type Session = { id: string; week: number; weekday: string; kind: string; title: string; prompt: string };
type Dimension = { id: string; met: boolean; note: string };

export default function InterviewTrackPage() {
  const [role, setRole] = useState<string>(ROLES[0][0]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState("");
  const [dimensions, setDimensions] = useState<Dimension[]>([]);

  async function load(next = role) {
    const response = await apiFetch(`/v1/interview-track/${next}`);
    if (!response.ok) {
      setNote("That track is not available.");
      return;
    }
    const body = (await response.json()) as { sessions: Session[] };
    setSessions(body.sessions);
    setDimensions([]);
  }

  async function score() {
    const response = await apiFetch(`/v1/interview-track/${role}`, {
      method: "POST",
      body: JSON.stringify({ answer }),
    });
    if (!response.ok) {
      setNote("The rubric could not score that answer.");
      return;
    }
    const body = (await response.json()) as { passed: boolean; dimensions: Dimension[] };
    setDimensions(body.dimensions);
    setNote(body.passed ? "The four beats are present." : "A beat is still missing.");
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-serif text-4xl">Interview track</h1>
      <p className="mt-2 text-sm text-muted">Two weeks of mock interviews, scenario drills, STAR prep, and a resume line. The rubric scores situation, task, action, and result.</p>
      <label className="mt-6 block text-sm font-semibold" htmlFor="interview-role">
        Role
        <select
          id="interview-role"
          className="mt-1 block rounded-xl border border-line bg-card px-3 py-2"
          value={role}
          onChange={(event) => {
            setRole(event.target.value);
            setSessions([]);
          }}
        >
          {ROLES.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button type="button" className="mt-3 rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper" onClick={() => void load()}>
        Show the two-week plan
      </button>
      {sessions.length ? (
        <ol className="mt-6 space-y-3">
          {sessions.map((session) => (
            <li key={session.id} className="rounded-2xl border border-line bg-card p-4">
              <p className="text-sm font-semibold">
                Week {session.week} {session.weekday} · {session.kind}
              </p>
              <h2 className="font-serif text-2xl">{session.title}</h2>
              <p className="mt-1 text-sm">{session.prompt}</p>
            </li>
          ))}
        </ol>
      ) : null}
      <label className="mt-6 block text-sm font-semibold" htmlFor="star-answer">
        STAR answer
        <textarea
          id="star-answer"
          className="mt-1 min-h-32 w-full rounded-xl border border-line bg-card p-3"
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
        />
      </label>
      <button type="button" className="mt-3 rounded-full border border-line px-4 py-2 text-sm font-semibold" onClick={() => void score()}>
        Score with the rubric
      </button>
      {note ? <p className="mt-3 text-sm">{note}</p> : null}
      {dimensions.length ? (
        <ul className="mt-3 list-disc pl-5 text-sm">
          {dimensions.map((item) => (
            <li key={item.id}>
              {item.id}: {item.note}
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
