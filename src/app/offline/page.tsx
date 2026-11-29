"use client";

import { useState } from "react";
import { OFFLINE_KEY, readOfflineLessons, type SavedLesson } from "@/lib/pwa/offline";

export default function OfflinePage() {
  const [lessons, setLessons] = useState<SavedLesson[] | null>(null);
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-serif text-4xl tracking-tight">Offline lessons</h1>
      <p className="mt-2 text-muted">Lessons you saved stay on this device when the network is down.</p>
      <button
        type="button"
        className="mt-4 rounded-full border border-line px-4 py-2 text-sm font-semibold"
        onClick={() => setLessons(readOfflineLessons(window.localStorage.getItem(OFFLINE_KEY)))}
      >
        Show saved lessons
      </button>
      {lessons && lessons.length === 0 ? <p className="mt-6">No lessons saved yet.</p> : null}
      {lessons?.map((lesson) => (
        <article key={`${lesson.subjectId}/${lesson.lessonId}`} className="mt-6">
          <h2 className="font-serif text-2xl">{lesson.title}</h2>
          <pre className="mt-3 whitespace-pre-wrap font-sans">{lesson.body}</pre>
        </article>
      ))}
    </main>
  );
}
