"use client";

import Link from "next/link";
import { useState } from "react";
import { apiFetch, readToken } from "@/lib/auth/client";
import type { PublicCatalog } from "@/lib/content/types";
import { answerConversation, planGoal, promptFor, startConversation, type Conversation } from "@/lib/plan/conversation";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";
import { TopBar } from "./top-bar";
import { useLearner } from "./use-learner";

type PlanWeek = { goal: string; lessons: string[]; practice: string };
type CoachPlan = { title: string; weeks: PlanWeek[] };

export function ConversationIntake({ catalog }: { catalog: PublicCatalog }) {
  const learner = useLearner();
  const locale = useLocale();
  const started = startConversation();
  const [conversation, setConversation] = useState<Conversation>(started.conversation);
  const [prompt, setPrompt] = useState(started.prompt);
  const [transcript, setTranscript] = useState<Array<{ prompt: string; answer: string }>>([]);
  const [draft, setDraft] = useState("");
  const [plan, setPlan] = useState<CoachPlan | null>(null);
  const [mode, setMode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!learner.ready) return <p className="px-6 py-16 text-muted">{translate(locale, "intakeOpening")}</p>;
  if (!learner.profile) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="font-serif text-4xl">{translate(locale, "intakeSetup")}</h1>
        <Link href="/" className="mt-6 inline-block font-semibold text-copper-deep">
          Set up a learner
        </Link>
      </main>
    );
  }

  async function submit(answer: string) {
    const next = answerConversation(conversation, answer);
    const history = [...transcript, { prompt, answer }];
    setTranscript(history);
    setDraft("");
    setConversation(next.conversation);
    setPrompt(next.prompt);
    if (!next.done) return;
    const token = readToken();
    if (!token) {
      setError("Sign in before the coach writes the plan.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await apiFetch("/v1/coach/plan", {
        method: "POST",
        body: JSON.stringify({ goal: planGoal(next.conversation), weeks: 4 }),
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || "The coach could not write the plan.");
      }
      const body = (await response.json()) as { mode: string; plan: CoachPlan };
      setMode(body.mode);
      setPlan(body.plan);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The coach could not write the plan.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <TopBar catalog={catalog} profile={learner.profile} onTrackChange={learner.setTrack} />
      <main id="main" className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{translate(locale, "intakeEyebrow")}</p>
        <h1 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">{translate(locale, "intakeHeading")}</h1>
        <p className="mt-3 text-muted">
          One question at a time: the target role, the technologies and years, then a level for each technology. The last answer calls the coach for a four-week plan.
        </p>
        <ol className="mt-8 space-y-3">
          {transcript.map((turn) => (
            <li key={`${turn.prompt}-${turn.answer}`} className="rounded-2xl border border-line bg-card px-4 py-3 text-sm">
              <p className="font-semibold">{turn.prompt}</p>
              <p className="mt-1">{turn.answer}</p>
            </li>
          ))}
        </ol>
        {conversation.phase !== "done" ? (
          <form
            className="mt-6 rounded-2xl border border-line bg-card p-4 sm:p-5"
            onSubmit={(event) => {
              event.preventDefault();
              const answer = draft.trim();
              if (!answer || busy) return;
              void submit(answer);
            }}
          >
            <label htmlFor="intake-answer" className="font-semibold">
              {prompt || promptFor(conversation)}
            </label>
            <input
              id="intake-answer"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="mt-3 w-full rounded-xl border border-line bg-paper px-3 py-2"
            />
            {conversation.phase === "level" ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {(["beginner", "intermediate", "senior"] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    className="rounded-full border border-line px-3 py-1 text-sm font-semibold"
                    onClick={() => void submit(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            ) : null}
            <button type="submit" disabled={busy} className="mt-4 rounded-full bg-spruce px-5 py-2.5 font-semibold text-paper">
              {translate(locale, "intakeContinue")}
            </button>
          </form>
        ) : null}
        {busy ? <p className="mt-4 text-sm text-muted">The coach is writing the plan…</p> : null}
        {error ? <p className="mt-4 text-sm text-bad">{error}</p> : null}
        {plan ? (
          <section aria-live="polite" className="mt-8">
            <h2 className="font-serif text-3xl">{plan.title}</h2>
            <p className="mt-1 text-sm text-muted">{mode === "demo" ? "Demo mode" : "Live model"}</p>
            <ol className="mt-4 space-y-3">
              {plan.weeks.map((week, index) => (
                <li key={week.goal} className="rounded-2xl border border-line bg-card px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Week {index + 1}</p>
                  <p className="font-semibold">{week.goal}</p>
                  <p className="mt-1 text-sm">{week.practice}</p>
                  <p className="mt-1 text-sm text-muted">{week.lessons.join(", ")}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
        <p className="mt-8 text-sm">
          <Link href="/intake" className="font-semibold text-copper-deep">
            Paste a profile instead
          </Link>
        </p>
      </main>
    </>
  );
}
