"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/auth/client";

export default function MentorGradePage() {
  const [learnerEmail, setLearnerEmail] = useState("");
  const [target, setTarget] = useState("capstone");
  const [situation, setSituation] = useState("");
  const [task, setTask] = useState("");
  const [action, setAction] = useState("");
  const [result, setResult] = useState("");
  const [comment, setComment] = useState("");
  const [note, setNote] = useState("");

  async function submit() {
    if (!situation.trim() || !task.trim() || !action.trim() || !result.trim()) {
      setNote("Fill situation, task, action, and result before you save.");
      return;
    }
    const response = await apiFetch("/v1/mentor/grades", {
      method: "POST",
      body: JSON.stringify({
        learner_email: learnerEmail,
        target,
        target_id: target,
        situation,
        task,
        action,
        result,
        comment,
      }),
    });
    const body = (await response.json()) as { comment?: string; detail?: string };
    setNote(response.ok ? `Graded: ${body.comment}` : typeof body.detail === "string" ? body.detail : "The grade was rejected.");
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8">
      <h1 className="font-serif text-4xl">Grade a learner</h1>
      <p className="mt-2 text-sm text-muted">Score a capstone or an interview answer on situation, task, action, and result.</p>
      <form
        className="mt-6 grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <label className="text-sm font-semibold" htmlFor="learner-email">
          Learner email
          <input id="learner-email" className="mt-1 block w-full rounded-xl border border-line px-3 py-2" value={learnerEmail} onChange={(event) => setLearnerEmail(event.target.value)} />
        </label>
        <label className="text-sm font-semibold" htmlFor="grade-target">
          What you are grading
          <select id="grade-target" className="mt-1 block rounded-xl border border-line px-3 py-2" value={target} onChange={(event) => setTarget(event.target.value)}>
            <option value="capstone">Capstone</option>
            <option value="interview">Interview</option>
          </select>
        </label>
        <label className="text-sm font-semibold" htmlFor="grade-situation">
          Situation
          <input id="grade-situation" className="mt-1 block w-full rounded-xl border border-line px-3 py-2" value={situation} onChange={(event) => setSituation(event.target.value)} />
        </label>
        <label className="text-sm font-semibold" htmlFor="grade-task">
          Task
          <input id="grade-task" className="mt-1 block w-full rounded-xl border border-line px-3 py-2" value={task} onChange={(event) => setTask(event.target.value)} />
        </label>
        <label className="text-sm font-semibold" htmlFor="grade-action">
          Action
          <input id="grade-action" className="mt-1 block w-full rounded-xl border border-line px-3 py-2" value={action} onChange={(event) => setAction(event.target.value)} />
        </label>
        <label className="text-sm font-semibold" htmlFor="grade-result">
          Result
          <input id="grade-result" className="mt-1 block w-full rounded-xl border border-line px-3 py-2" value={result} onChange={(event) => setResult(event.target.value)} />
        </label>
        <label className="text-sm font-semibold" htmlFor="grade-comment">
          Comment
          <input id="grade-comment" className="mt-1 block w-full rounded-xl border border-line px-3 py-2" value={comment} onChange={(event) => setComment(event.target.value)} />
        </label>
        <button type="submit" className="mt-2 w-fit rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper">
          Save grade
        </button>
      </form>
      {note ? (
        <p className="mt-4 text-sm" aria-live="polite">
          {note}
        </p>
      ) : null}
    </main>
  );
}
