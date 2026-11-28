"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useState } from "react";
import type { PublicLesson, Track } from "@/lib/content/types";
import { PLAN_STORAGE_KEY, currentStep, planStats, withProgress, type SkillPlan } from "@/lib/plan/build";
import { parsePlan } from "@/lib/plan/storage";
import type { LearnerProfile } from "@/lib/progress/profile";

export function TutorPanel({
  profile,
  track,
  lesson,
  variant = "dock",
}: {
  profile: LearnerProfile;
  track: Track;
  lesson: PublicLesson | null;
  variant?: "dock" | "page";
}) {
  const transport = new DefaultChatTransport({
    api: "/api/chat",
    body: () => ({
      context: {
        trackId: profile.trackId,
        displayName: profile.displayName,
        subjectId: lesson?.subjectId,
        lessonId: lesson?.id,
        completedLessonIds: profile.completedLessonIds,
        plan: readPlanContext(profile.completedLessonIds),
      },
    }),
  });

  const welcome = welcomeText(profile.displayName, track, lesson);
  const { messages, sendMessage, status, error } = useChat({
    transport,
    messages: [
      {
        id: "welcome",
        role: "assistant",
        parts: [{ type: "text", text: welcome }],
      },
    ],
  });
  const [draft, setDraft] = useState("");
  const [mode, setMode] = useState<"demo" | "live" | null>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    let cancelled = false;
    fetch("/api/status")
      .then((response) => response.json())
      .then((body: { mode?: "demo" | "live" }) => {
        if (!cancelled && (body.mode === "demo" || body.mode === "live")) setMode(body.mode);
      })
      .catch(() => {
        if (!cancelled) setMode("demo");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const prompts = lesson?.exercise
    ? ["Explain this in my track", "Give me a hint, not the answer", "Quiz me"]
    : ["Explain this in my track", "How does this show up in my scenario?", "Quiz me"];

  return (
    <section
      aria-label="Coach"
      className={`flex min-h-[32rem] flex-col rounded-[1.4rem] border border-line bg-card ${
        variant === "page" ? "min-h-[70vh]" : "lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]"
      }`}
    >
      <header className="border-b border-line px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl tracking-tight">Coach</h2>
          <span className="rounded-full bg-mist px-2 py-0.5 text-xs font-semibold text-spruce">
            {mode === "live" ? "Live model" : mode === "demo" ? "Demo mode" : "Checking"}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">
          {lesson ? lesson.title : "Curriculum desk"} · {track.name}
        </p>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {busy ? <p className="text-sm text-muted">The coach is writing…</p> : null}
        {error ? <p className="text-sm text-bad">{error.message}</p> : null}
      </div>
      <div className="border-t border-line px-4 py-3">
        <div className="mb-2 flex flex-wrap gap-2">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={busy}
              onClick={() => sendMessage({ text: prompt })}
              className="rounded-full border border-line px-3 py-1 text-xs font-semibold hover:border-copper disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const text = draft.trim();
            if (!text || busy) return;
            sendMessage({ text });
            setDraft("");
          }}
        >
          <label className="sr-only" htmlFor={`coach-draft-${lesson?.id ?? "desk"}`}>
            Message the coach
          </label>
          <input
            id={`coach-draft-${lesson?.id ?? "desk"}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={lesson?.exercise ? "Ask for a hint, not the finished SQL" : "Ask about this lesson"}
            className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2"
          />
          <button type="submit" disabled={busy} className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}

function MessageBubble({ message }: { message: UIMessage }) {
  const text = message.parts
    .filter((part) => part.type === "text")
    .map((part) => ("text" in part ? part.text : ""))
    .join("");
  const mine = message.role === "user";
  return (
    <div className={`max-w-[95%] rounded-2xl px-3 py-2 text-sm leading-6 ${mine ? "ml-auto bg-spruce text-paper" : "bg-paper"}`}>
      <CoachText text={text} light={mine} />
    </div>
  );
}

function CoachText({ text, light }: { text: string; light: boolean }) {
  const chunks = text.split("```");
  return (
    <>
      {chunks.map((chunk, index) => {
        if (index % 2 === 1) {
          const code = chunk.replace(/^[a-z]+\n/i, "");
          return (
            <pre key={index} className="my-2 overflow-x-auto rounded-lg bg-spruce-deep p-2 text-xs text-paper">
              <code>{code}</code>
            </pre>
          );
        }
        return (
          <p key={index} className={`whitespace-pre-wrap ${light ? "" : "text-ink"}`}>
            {chunk}
          </p>
        );
      })}
    </>
  );
}

function readPlanContext(completedLessonIds: string[]) {
  if (typeof window === "undefined") return undefined;
  const stored = parsePlan(window.localStorage.getItem(PLAN_STORAGE_KEY));
  if (!stored) return undefined;
  const plan: SkillPlan = withProgress(stored, completedLessonIds);
  const focus = currentStep(plan);
  const stats = planStats(plan);
  return {
    goalTitle: plan.goalTitle,
    currentTitle: focus?.title,
    remainingPublished: stats.published - stats.done,
  };
}

function welcomeText(name: string, track: Track, lesson: PublicLesson | null): string {
  const place = lesson
    ? `You have “${lesson.title}” open. ${lesson.exercise ? "There is an exercise on this page, so ask me for a hint if you want the answer withheld." : "Ask me to explain it in your track, or to quiz you."}`
    : "No lesson is open. I can help you choose a published dbt or Snowflake lesson. Outlined subjects are not written yet.";
  if (track.id === "student") {
    return `${name}, I will coach this the way an interviewer listens: definition first, then a small example. ${place}`;
  }
  if (track.id === "client") {
    return `${name}, I will keep the examples on your tables and say why a change matters before the syntax. ${place}`;
  }
  return `${name}, I will keep this at a P2P delivery standard. ${place}`;
}
