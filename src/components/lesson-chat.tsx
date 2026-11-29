"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import { apiBase, readToken } from "@/lib/auth/client";
import type { PublicLesson } from "@/lib/content/types";
import { consumeSse, type SseEvent } from "@/lib/tutor/sse";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";

type Citation = { lessonId: string; title: string; excerpt: string };
type Turn = { id: string; role: "user" | "coach"; text: string; citations: Citation[] };

export function LessonChat({
  lesson,
  trackId,
  displayName,
}: {
  lesson: PublicLesson;
  trackId: string;
  displayName: string;
}) {
  const locale = useLocale();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"demo" | "live" | null>(null);

  async function send(text: string) {
    const token = readToken();
    if (!token || busy) return;
    setError("");
    setBusy(true);
    const turnId = `coach-${Date.now()}`;
    setTurns((current) => [
      ...current,
      { id: `user-${turnId}`, role: "user", text, citations: [] },
      { id: turnId, role: "coach", text: "", citations: [] },
    ]);
    try {
      const response = await fetch(`${apiBase()}/v1/coach/chat`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subjectId: lesson.subjectId,
          lessonId: lesson.id,
          trackId,
          message: text,
        }),
      });
      if (!response.ok || !response.body) {
        const detail = await response.text();
        throw new Error(detail || "The coach could not answer.");
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const step = await reader.read();
        if (step.done) break;
        buffer += decoder.decode(step.value, { stream: true });
        const parsed = consumeSse(buffer);
        buffer = parsed.rest;
        applyEvents(turnId, parsed.events, setTurns, setMode);
      }
      const tail = consumeSse(`${buffer}\n\n`);
      applyEvents(turnId, tail.events, setTurns, setMode);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The coach could not answer.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-label={translate(locale, "lessonCoach")} className="flex min-h-[32rem] flex-col rounded-[1.4rem] border border-line bg-card lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]">
      <header className="border-b border-line px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl tracking-tight">{translate(locale, "coachTitle")}</h2>
          <span className="rounded-full bg-mist px-2 py-0.5 text-xs font-semibold text-spruce">
            {mode === "live" ? "Live model" : mode === "demo" ? "Demo mode" : "This lesson"}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">
          {lesson.title} · {displayName}
        </p>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {turns.length === 0 ? (
          <p className="text-sm text-muted">Ask about this lesson. Citations come from the page you have open.</p>
        ) : null}
        {turns.map((turn) => (
          <article key={turn.id} className={turn.role === "user" ? "ml-8 rounded-2xl bg-paper px-3 py-2 text-sm" : "mr-4 text-sm leading-6"}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{turn.role === "user" ? "You" : "Coach"}</p>
            <p aria-live={turn.role === "coach" ? "polite" : undefined}>{turn.text}</p>
            {turn.citations.length ? (
              <ul className="mt-2 space-y-2">
                {turn.citations.map((citation) => (
                  <li key={citation.excerpt} className="rounded-xl border border-line bg-mist px-3 py-2 text-xs leading-5">
                    <p className="font-semibold text-spruce">Source · {citation.title}</p>
                    <p>{citation.excerpt}</p>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
        {busy ? (
          <p className="text-sm text-muted" aria-live="polite">
            The coach is writing…
          </p>
        ) : null}
        {error ? (
          <p className="text-sm text-bad" aria-live="assertive">
            {error}
          </p>
        ) : null}
      </div>
      <form
        className="border-t border-line px-4 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          const text = draft.trim();
          if (!text || busy) return;
          if (!readToken()) {
            setError("Sign in to talk to the coach on this lesson.");
            return;
          }
          setDraft("");
          void send(text);
        }}
      >
        <label htmlFor="lesson-coach-message" className="text-sm font-semibold">
          {translate(locale, "chatMessage")}
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="lesson-coach-message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 py-2"
          />
            <button type="submit" disabled={busy} className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper disabled:opacity-50">
              {translate(locale, "chatSend")}
            </button>
          </div>
        </form>
    </section>
  );
}

function applyEvents(
  turnId: string,
  events: SseEvent[],
  setTurns: Dispatch<SetStateAction<Turn[]>>,
  setMode: (mode: "demo" | "live") => void,
) {
  for (const event of events) {
    if (event.event === "citation") {
      const citation = event.data as Citation;
      setTurns((current) =>
        current.map((turn) => (turn.id === turnId ? { ...turn, citations: [...turn.citations, citation] } : turn)),
      );
    } else if (event.event === "delta") {
      const text = String(event.data.text ?? "");
      setTurns((current) => current.map((turn) => (turn.id === turnId ? { ...turn, text: turn.text + text } : turn)));
    } else if (event.event === "done" && (event.data.mode === "demo" || event.data.mode === "live")) {
      setMode(event.data.mode);
    }
  }
}
