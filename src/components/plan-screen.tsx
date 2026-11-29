"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { PublicCatalog, PublicQuestion } from "@/lib/content/types";
import type { AcademyCourse } from "@/lib/plan/academy";
import {
  buildSkillPlan,
  currentStep,
  listLearnerGoals,
  planStats,
  withProgress,
  PLAN_EVENT,
  type SkillPlan,
} from "@/lib/plan/build";
import { apiFetch } from "@/lib/auth/client";
import {
  defaultLearnerGoalId,
  orderedGroups,
  rolesUnlockedByCertificate,
  type RoleGoalSource,
} from "@/lib/plan/role-goals";
import { createBrowserPlanStore } from "@/lib/plan/storage";
import { PersonalPlanStudio } from "./personal-plan";
import { TopBar } from "./top-bar";
import { useLearner } from "./use-learner";

const INTAKE_KEY = "coachsphere.intake.v1";

function readIntakeRole(): { roleId?: string; roleTitle?: string } {
  if (typeof window === "undefined") return {};
  try {
    const data = JSON.parse(window.localStorage.getItem(INTAKE_KEY) ?? "null") as {
      roleId?: string;
      roleTitle?: string;
    } | null;
    return { roleId: data?.roleId, roleTitle: data?.roleTitle };
  } catch {
    return {};
  }
}

export function PlanScreen({
  catalog,
  academy = [],
  quizzes = {},
  roleSources,
}: {
  catalog: PublicCatalog;
  academy?: AcademyCourse[];
  quizzes?: Record<string, PublicQuestion[]>;
  roleSources: RoleGoalSource[];
}) {
  const learner = useLearner();
  const [plan, setPlan] = useState<SkillPlan | null | undefined>(undefined);
  const [unlockedRoleIds, setUnlockedRoleIds] = useState<string[]>([]);
  const intakeGoal = useSyncExternalStore(
    () => () => undefined,
    () => defaultLearnerGoalId(readIntakeRole()),
    () => "pega-bsa",
  );
  const goals = listLearnerGoals(roleSources, unlockedRoleIds);
  const [chosenGoalId, setChosenGoalId] = useState<string | null>(null);
  const goalId = chosenGoalId ?? intakeGoal;

  useEffect(() => {
    let cancelled = false;
    apiFetch("/v1/me/dashboard")
      .then(async (response) => {
        if (!response.ok || cancelled) return;
        const body = (await response.json()) as { certificate?: { title?: string } | null };
        if (!cancelled) setUnlockedRoleIds(rolesUnlockedByCertificate(body.certificate?.title));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const store = createBrowserPlanStore();
    const sync = () => setPlan(store.read());
    sync();
    window.addEventListener(PLAN_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PLAN_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (!learner.ready || plan === undefined) {
    return <p className="px-6 py-16 text-muted">Opening your plan…</p>;
  }
  if (!learner.profile) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="font-serif text-4xl">Choose a track first</h1>
        <Link href="/" className="mt-6 inline-block font-semibold text-copper-deep">
          Set up a learner
        </Link>
      </main>
    );
  }

  const profile = learner.profile;
  const active = plan ? withProgress(plan, profile.completedLessonIds) : null;
  const focus = active ? currentStep(active) : undefined;
  const stats = active ? planStats(active) : null;

  return (
    <>
      <TopBar catalog={catalog} profile={profile} onTrackChange={learner.setTrack} />
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        <PersonalPlanStudio catalog={catalog} trackId={profile.trackId} academy={academy} quizzes={quizzes} />
        <p className="mt-12 text-xs uppercase tracking-[0.16em] text-muted">Role plan</p>
        <h2 className="mt-2 font-serif text-3xl tracking-tight">Follow a role</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Pick the role you are studying. Month 2 appears after the month 1 certificate for that role. Finished lessons stay done. The first unfinished published lesson is the one the coach treats as current.
        </p>

        <form
          className="mt-8 rounded-2xl border border-line bg-card p-5"
          onSubmit={(event) => {
            event.preventDefault();
            const next = buildSkillPlan({
              catalog,
              trackId: profile.trackId,
              goalId,
              roleSources,
              completedLessonIds: profile.completedLessonIds,
            });
            createBrowserPlanStore().write(next);
          }}
        >
          <label htmlFor="plan-goal" className="text-sm font-semibold">
            Goal
          </label>
          <select
            id="plan-goal"
            value={goalId}
            onChange={(event) => setChosenGoalId(event.target.value)}
            className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2"
          >
            {orderedGroups(goals).map((group) => (
              <optgroup key={group} label={group}>
                {goals
                  .filter((goal) => goal.group === group)
                  .map((goal) => (
                    <option key={goal.id} value={goal.id}>
                      {goal.title}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <p className="mt-2 text-sm text-muted">{goals.find((goal) => goal.id === goalId)?.summary}</p>
          <button type="submit" className="mt-4 rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
            {active ? "Replace my plan" : "Build my plan"}
          </button>
        </form>

        {active && stats ? (
          <section className="mt-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-serif text-3xl">{active.goalTitle}</h2>
                <p className="mt-1 text-sm text-muted">
                  {stats.done} of {stats.published} published lessons done
                  {stats.outlined ? ` · ${stats.outlined} outlined for later` : ""}
                  {stats.minutesRemaining ? ` · about ${stats.minutesRemaining} min left` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => createBrowserPlanStore().clear()}
                className="text-sm font-semibold text-copper-deep"
              >
                Clear plan
              </button>
            </div>
            {focus ? (
              <p className="mt-4 rounded-2xl bg-spruce px-4 py-3 text-paper">
                Current step: {focus.title}.{" "}
                <Link href={`/learn/${focus.subjectId}/${focus.lessonId}`} className="font-semibold underline">
                  Open it
                </Link>
              </p>
            ) : (
              <p className="mt-4 rounded-2xl bg-mist px-4 py-3 text-sm">
                Every published lesson in this plan is done. Outlined steps are waiting on the next writing pass.
              </p>
            )}
            <ol className="mt-4 space-y-2">
              {active.steps.map((step, index) => (
                <li key={step.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-muted">
                      {index + 1} · {step.state}
                    </p>
                    {step.lessonStatus === "published" ? (
                      <Link href={`/learn/${step.subjectId}/${step.lessonId}`} className="font-semibold hover:text-copper-deep">
                        {step.title}
                      </Link>
                    ) : (
                      <p className="font-semibold text-muted">{step.title}</p>
                    )}
                    <p className="text-sm text-muted">{step.summary}</p>
                  </div>
                  <span className="text-sm text-muted">{step.durationMinutes} min</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </main>
    </>
  );
}
