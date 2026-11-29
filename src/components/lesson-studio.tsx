"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PublicCatalog, PublicLesson } from "@/lib/content/types";
import { MarkdownBody } from "./markdown-body";
import { QuizPanel } from "./quiz-panel";
import { TopBar } from "./top-bar";
import { LessonChat } from "./lesson-chat";
import { PythonLab } from "./python-lab";
import { useLearner } from "./use-learner";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";
import { OFFLINE_KEY, readOfflineLessons, saveOfflineLesson } from "@/lib/pwa/offline";

export function LessonStudio({
  catalog,
  lesson,
}: {
  catalog: PublicCatalog;
  lesson: PublicLesson;
}) {
  const locale = useLocale();
  const learner = useLearner();
  const { profile, ready, update } = learner;
  const [tab, setTab] = useState<"lesson" | "quiz">("lesson");
  const subject = catalog.subjects.find((item) => item.id === lesson.subjectId);
  const [savedNote, setSavedNote] = useState("");

  useEffect(() => {
    if (!profile) return;
    if (profile.lastLessonId === lesson.id && profile.lastSubjectId === lesson.subjectId) return;
    update({ lastLessonId: lesson.id, lastSubjectId: lesson.subjectId });
  }, [profile, lesson.id, lesson.subjectId, update]);

  if (!ready) return <p className="px-6 py-16 text-muted">Opening the lesson…</p>;
  if (!profile) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="font-serif text-4xl">{translate(locale, "intakeSetup")}</h1>
        <p className="mt-3 text-muted">The coach uses your track to pick examples.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
          Back to the desk
        </Link>
      </main>
    );
  }

  const track = catalog.tracks.find((item) => item.id === profile.trackId) ?? catalog.tracks[0];
  const complete = profile.completedLessonIds.includes(lesson.id);

  return (
    <>
      <TopBar catalog={catalog} profile={profile} onTrackChange={learner.setTrack} />
      <div className="mx-auto grid max-w-[90rem] gap-4 px-4 py-4 lg:grid-cols-[16.5rem_minmax(0,1fr)_22rem] lg:px-6">
        <nav aria-label={translate(locale, "curriculum")} className="space-y-3 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
          {subject?.modules.map((module) => (
            <details key={module.id} open={module.id === lesson.moduleId} className="rounded-2xl border border-line bg-card px-3 py-2">
              <summary className="cursor-pointer font-semibold">{module.title}</summary>
              <ol className="mt-2 space-y-1 pb-2 text-sm">
                {module.lessons.map((item) =>
                  item.status === "published" ? (
                    <li key={item.id}>
                      <Link
                        href={`/learn/${item.subjectId}/${item.id}`}
                        aria-current={item.id === lesson.id ? "page" : undefined}
                        className={`block rounded-lg px-2 py-1 ${item.id === lesson.id ? "bg-mist font-semibold text-spruce" : "hover:bg-paper"}`}
                      >
                        {profile.completedLessonIds.includes(item.id) ? "Done · " : ""}
                        {item.title}
                      </Link>
                    </li>
                  ) : (
                    <li key={item.id} className="px-2 py-1 text-muted">
                      {item.title}
                      <span className="block text-xs">Outlined</span>
                    </li>
                  ),
                )}
              </ol>
            </details>
          ))}
        </nav>

        <main id="main" className="min-w-0 max-w-full rounded-[1.4rem] border border-line bg-card px-4 py-6 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <span>{lesson.durationMinutes} min</span>
            {lesson.exercise ? <span className="rounded-full bg-paper-deep px-2 py-0.5 text-copper-deep">Exercise</span> : null}
            {lesson.lab ? <span className="rounded-full bg-mist px-2 py-0.5 text-spruce">Lab in Phase 2</span> : null}
            {complete ? <span className="rounded-full bg-mist px-2 py-0.5 text-good">Complete</span> : null}
            <button
              type="button"
              className="rounded-full border border-line px-2 py-0.5 normal-case tracking-normal"
              onClick={() => {
                const next = saveOfflineLesson(readOfflineLessons(window.localStorage.getItem(OFFLINE_KEY)), {
                  subjectId: lesson.subjectId,
                  lessonId: lesson.id,
                  title: lesson.title,
                  body: lesson.body,
                });
                window.localStorage.setItem(OFFLINE_KEY, JSON.stringify(next));
                setSavedNote("Saved for offline");
              }}
            >
              {translate(locale, "saveOffline")}
            </button>
            {savedNote ? <span className="normal-case tracking-normal">{savedNote}</span> : null}
          </div>
          <div role="tablist" aria-label={translate(locale, "lessonCheck")} className="mt-4 flex gap-2">
            {(["lesson", "quiz"] as const).map((value) => (
              <button
                key={value}
                type="button"
                role="tab"
                id={`${value}-tab`}
                aria-selected={tab === value}
                aria-controls={`${value}-panel`}
                tabIndex={tab === value ? 0 : -1}
                onClick={() => setTab(value)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                  event.preventDefault();
                  setTab(tab === "lesson" ? "quiz" : "lesson");
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold ${tab === value ? "bg-spruce text-paper" : "bg-paper text-ink"}`}
              >
                {value === "lesson" ? translate(locale, "lessonTab") : translate(locale, "quizTab")}
              </button>
            ))}
          </div>

          {tab === "lesson" ? (
            <div role="tabpanel" id="lesson-panel" aria-labelledby="lesson-tab" className="mt-6">
              <aside className="mb-6 rounded-2xl bg-mist px-4 py-3 text-sm leading-6">
                <p className="font-semibold text-spruce">Track lens · {track.name}</p>
                <p className="mt-1">{lesson.trackNotes[track.id]}</p>
              </aside>
              <MarkdownBody source={lesson.body} />
              {lesson.codingLabs && lesson.codingLabs.length > 0 ? (
                <PythonLab subjectId={lesson.subjectId} lessonId={lesson.id} labs={lesson.codingLabs} />
              ) : null}
              {lesson.lab ? (
                <p className="mt-6 rounded-2xl border border-dashed border-copper/50 bg-paper px-4 py-3 text-sm leading-6">
                  <span className="font-semibold">Phase 2 lab ({lesson.lab.runtime}). </span>
                  {lesson.lab.summary}
                </p>
              ) : null}
              <button
                type="button"
                onClick={() => learner.markLesson(lesson.subjectId, lesson.id, !complete)}
                className="mt-6 rounded-full border border-line px-4 py-2 text-sm font-semibold"
              >
                {complete ? "Mark as not finished" : "Mark lesson complete"}
              </button>
            </div>
          ) : (
            <div role="tabpanel" id="quiz-panel" aria-labelledby="quiz-tab" className="mt-6">
              <QuizPanel
                lesson={lesson}
                onPassed={(result) => learner.recordQuiz(lesson.subjectId, lesson.id, result)}
              />
            </div>
          )}
        </main>

        <LessonChat
          key={`${lesson.id}-${profile.trackId}`}
          lesson={lesson}
          trackId={profile.trackId}
          displayName={profile.displayName}
        />
      </div>
    </>
  );
}
