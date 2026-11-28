"use client";

import Link from "next/link";
import type { PublicCatalog } from "@/lib/content/types";
import { TopBar, firstLessonHref } from "./top-bar";
import { TutorPanel } from "./tutor-panel";
import { useLearner } from "./use-learner";

export function CoachScreen({ catalog }: { catalog: PublicCatalog }) {
  const learner = useLearner();
  if (!learner.ready) return <p className="px-6 py-16 text-muted">Opening the coach…</p>;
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
  const track = catalog.tracks.find((item) => item.id === profile.trackId) ?? catalog.tracks[0];
  const current =
    profile.lastSubjectId && profile.lastLessonId
      ? catalog.subjects
          .flatMap((subject) => subject.modules.flatMap((module) => module.lessons))
          .find((lesson) => lesson.subjectId === profile.lastSubjectId && lesson.id === profile.lastLessonId)
      : undefined;

  return (
    <>
      <TopBar catalog={catalog} profile={profile} onTrackChange={learner.setTrack} />
      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 lg:px-6">
        <div>
          <h1 className="font-serif text-4xl tracking-tight">Coach</h1>
          <p className="mt-2 max-w-2xl text-muted">
            The coach knows your track{current ? ` and can keep going from ${current.title}` : ""}. Open a lesson when you want it to read that page.
          </p>
          <Link href={current ? `/learn/${current.subjectId}/${current.id}` : firstLessonHref(catalog)} className="mt-3 inline-block text-sm font-semibold text-copper-deep">
            {current ? `Return to ${current.title}` : "Open the first lesson"}
          </Link>
        </div>
        <TutorPanel key={profile.trackId} profile={profile} track={track} lesson={null} variant="page" />
      </main>
    </>
  );
}
