"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PublicCatalog, PublicQuestion, TrackId } from "@/lib/content/types";
import type { AcademyCourse } from "@/lib/plan/academy";
import { planLevelsFromInferences, startFromIntake } from "@/lib/plan/from-intake";
import { buildSprintDays } from "@/lib/plan/sprint-days";
import { linkedInShareUrl, planPdf, planSummary } from "@/lib/plan/share";
import {
  answerInterview,
  buildPersonalPlan,
  markTask,
  planToMarkdown,
  reviewSprint,
  sampleAnswer,
  sprintProgress,
  startInterview,
  type Interview,
  type PersonalPlan,
} from "@/lib/plan/personal";
import { SprintDays } from "./sprint-days";

const STORAGE_KEY = "coachsphere.personal-plan.v1";
const INTAKE_KEY = "coachsphere.intake.v1";

function readIntake(): { text: string; roleTitle: string; inferences: { skillId: string; level: string }[] } | null {
  const raw = window.localStorage.getItem(INTAKE_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as {
      text?: string;
      roleTitle?: string;
      inferences?: { skillId: string; level: string }[];
    };
    if (!data || !Array.isArray(data.inferences)) return null;
    return { text: data.text ?? "", roleTitle: data.roleTitle ?? "", inferences: data.inferences };
  } catch {
    return null;
  }
}

export function PersonalPlanStudio({
  catalog,
  trackId,
  academy = [],
  quizzes = {},
}: {
  catalog: PublicCatalog;
  trackId: TrackId;
  academy?: AcademyCourse[];
  quizzes?: Record<string, PublicQuestion[]>;
}) {
  const [profileText, setProfileText] = useState(() => (typeof window === "undefined" ? "" : (readIntake()?.text ?? "")));
  const [currentTitle, setCurrentTitle] = useState("");
  const [targetJob, setTargetJob] = useState(() => (typeof window === "undefined" ? "" : (readIntake()?.roleTitle ?? "")));
  const [interview, setInterview] = useState<Interview | null>(null);
  const [prompt, setPrompt] = useState("");
  const [draft, setDraft] = useState("");
  const [plan, setPlan] = useState<PersonalPlan | null>(null);
  const [weeks, setWeeks] = useState<2 | 4>(4);
  const [reviewWeek, setReviewWeek] = useState(1);
  const [reviewNote, setReviewNote] = useState("");
  const [coachReply, setCoachReply] = useState("");
  const [markdown, setMarkdown] = useState("");
  const [skippedKnown, setSkippedKnown] = useState(false);

  const stage = plan ? "plan" : interview ? "interview" : "intake";
  const progressLabel = useMemo(() => {
    if (!plan) return "";
    const totals = plan.sprints.map(sprintProgress);
    const done = totals.reduce((sum, item) => sum + item.done, 0);
    const total = totals.reduce((sum, item) => sum + item.total, 0);
    return `${done} of ${total} tasks done`;
  }, [plan]);

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Personalized plan · demo coach</p>
      <h2 className="mt-2 font-serif text-3xl tracking-tight">
        {stage === "intake" ? "Share where you are" : stage === "interview" ? "Interview" : "Your sprint plan"}
      </h2>

      {stage === "intake" ? (
        <form
          className="mt-6 space-y-4 rounded-2xl border border-line bg-card p-5"
          onSubmit={(event) => {
            event.preventDefault();
            const saved = readIntake();
            if (saved && saved.inferences.length > 0 && (saved.roleTitle || targetJob)) {
              const started = startFromIntake({
                profileText: profileText || saved.text,
                currentTitle,
                targetRole: targetJob || saved.roleTitle,
                knownLevels: planLevelsFromInferences(saved.inferences),
              });
              setInterview(started.interview);
              setPrompt(started.prompt);
              setSkippedKnown(true);
            } else {
              const started = startInterview({ profileText, currentTitle, targetJob });
              setInterview(started.interview);
              setPrompt(started.prompt);
            }
            setDraft("");
          }}
        >
          <label className="block text-sm font-semibold" htmlFor="profile-text">
            Resume or LinkedIn summary
            <textarea
              id="profile-text"
              value={profileText}
              onChange={(event) => setProfileText(event.target.value)}
              rows={6}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2"
              placeholder="Paste a short summary of your work."
            />
          </label>
          <label className="block text-sm font-semibold" htmlFor="current-title">
            Current role
            <input
              id="current-title"
              value={currentTitle}
              onChange={(event) => setCurrentTitle(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2"
              placeholder="Analyst, consultant, student..."
            />
          </label>
          <label className="block text-sm font-semibold" htmlFor="target-job">
            Target job description
            <textarea
              id="target-job"
              value={targetJob}
              onChange={(event) => setTargetJob(event.target.value)}
              rows={4}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2"
              placeholder="What the role needs, in a few sentences."
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
              Start the interview
            </button>
            <button
              type="button"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold"
              onClick={() => {
                setProfileText("Student. Spreadsheets only. No warehouse work.");
                setCurrentTitle("Student");
                setTargetJob("Analytics engineer using dbt and Snowflake");
              }}
            >
              Fill the demo profile
            </button>
          </div>
        </form>
      ) : null}

      {stage === "interview" && interview ? (
        <form
          className="mt-6 space-y-4 rounded-2xl border border-line bg-card p-5"
          onSubmit={(event) => {
            event.preventDefault();
            const result = answerInterview(interview, draft);
            setInterview(result.interview);
            setDraft("");
            if (result.done) {
              const built = buildPersonalPlan({
                catalog,
                interview: result.interview,
                trackId,
                weeks,
                createdAt: new Date().toISOString(),
              });
              setPlan(built);
              window.localStorage.setItem(STORAGE_KEY, JSON.stringify(built));
              setPrompt("");
            } else {
              setPrompt(result.prompt);
            }
          }}
        >
          {skippedKnown ? (
            <p className="text-sm text-muted">
              Your intake already named the target role and the skills in the paste, so those questions are skipped.
            </p>
          ) : null}
          <p className="font-semibold">{prompt}</p>
          <label className="block text-sm" htmlFor="interview-answer">
            Your answer
            <input
              id="interview-answer"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2"
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="rounded-full bg-spruce px-5 py-2.5 text-sm font-semibold text-paper">
              Send
            </button>
            <button
              type="button"
              className="text-sm font-semibold text-copper-deep"
              onClick={() => setDraft(sampleAnswer(interview))}
            >
              Use the demo answer
            </button>
            <label className="text-sm">
              Plan length
              <select
                value={weeks}
                onChange={(event) => setWeeks(Number(event.target.value) as 2 | 4)}
                className="ml-2 rounded-lg border border-line bg-paper px-2 py-1"
              >
                <option value={4}>4 weeks</option>
                <option value={2}>2 weeks</option>
              </select>
            </label>
          </div>
        </form>
      ) : null}

      {stage === "plan" && plan ? (
        <div className="mt-6 space-y-6">
          <p className="text-sm text-muted">
            {plan.weeks} weeks · {plan.hoursPerWeek} hours a week · {progressLabel}
          </p>
          <SprintDays days={buildSprintDays(plan, academy, quizzes)} />
          <section className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-serif text-2xl">Gaps</h3>
            <ul className="mt-3 space-y-1 text-sm">
              {plan.gaps.map((gap) => (
                <li key={gap.skill}>
                  {gap.skill}: {gap.current} to {gap.target}
                </li>
              ))}
            </ul>
          </section>
          {plan.sprints.map((sprint) => {
            const counts = sprintProgress(sprint);
            return (
              <section key={sprint.week} className="rounded-2xl border border-line bg-card p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">
                  Sprint {sprint.week} · {counts.done}/{counts.total}
                </p>
                <h3 className="mt-1 font-serif text-2xl">{sprint.goal}</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {sprint.tasks.map((task) => (
                    <li key={task.id} className="flex gap-2">
                      <input
                        type="checkbox"
                        checked={task.done}
                        aria-label={task.title}
                        onChange={(event) => {
                          const updated = markTask(plan, task.id, event.target.checked);
                          setPlan(updated);
                          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
                        }}
                      />
                      <span>
                        <span className="font-semibold">{task.title}. </span>
                        {task.lessonId ? (
                          <Link href={`/learn/${task.subjectId}/${task.lessonId}`} className="text-copper-deep">
                            Open the lesson
                          </Link>
                        ) : (
                          task.detail
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm">Project: {sprint.project}</p>
                <p className="mt-1 text-sm">Checkpoint: {sprint.checkpoint.prompt}</p>
              </section>
            );
          })}
          <form
            className="rounded-2xl border border-line bg-card p-5"
            onSubmit={(event) => {
              event.preventDefault();
              const result = reviewSprint(plan, reviewWeek, reviewNote);
              setPlan(result.plan);
              setCoachReply(result.coachReply);
              window.localStorage.setItem(STORAGE_KEY, JSON.stringify(result.plan));
            }}
          >
            <h3 className="font-serif text-2xl">Sprint review</h3>
            <label className="mt-3 block text-sm" htmlFor="review-week">
              Week you just finished
              <select
                id="review-week"
                value={reviewWeek}
                onChange={(event) => setReviewWeek(Number(event.target.value))}
                className="mt-1 rounded-lg border border-line bg-paper px-2 py-1"
              >
                {plan.sprints.slice(0, -1).map((sprint) => (
                  <option key={sprint.week} value={sprint.week}>
                    Sprint {sprint.week}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-3 block text-sm" htmlFor="review-note">
              How did it go?
              <textarea
                id="review-note"
                value={reviewNote}
                onChange={(event) => setReviewNote(event.target.value)}
                rows={3}
                className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2"
              />
            </label>
            <button type="submit" className="mt-3 rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper">
              Ask the coach to adjust
            </button>
            {coachReply ? <p className="mt-3 text-sm">{coachReply}</p> : null}
          </form>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              onClick={() => setMarkdown(planToMarkdown(plan))}
            >
              Export markdown
            </button>
            <button type="button" className="rounded-full border border-line px-4 py-2 text-sm font-semibold" onClick={() => window.print()}>
              Print
            </button>
            <a
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              href={linkedInShareUrl(planSummary(plan))}
              target="_blank"
              rel="noreferrer"
            >
              Share on LinkedIn
            </a>
            <button
              type="button"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              onClick={() => {
                const bytes = planPdf(plan);
                const blob = new Blob([Uint8Array.from(bytes)], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "coachsphere-plan.pdf";
                link.click();
                URL.revokeObjectURL(url);
              }}
            >
              Download PDF
            </button>
          </div>
          {markdown ? (
            <pre className="overflow-x-auto rounded-2xl bg-spruce-deep p-4 text-sm text-paper whitespace-pre-wrap">{markdown}</pre>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
