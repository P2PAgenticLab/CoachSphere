"use client";

import Link from "next/link";
import { useState } from "react";
import type { PublicCatalog, TrackId } from "@/lib/content/types";
import { GuidedTour } from "./guided-tour";
import { TopBar, firstLessonHref, publishedLessons } from "./top-bar";
import { Mark } from "./top-bar";
import { useLearner } from "./use-learner";

export function HomeScreen({ catalog }: { catalog: PublicCatalog }) {
  const learner = useLearner();

  if (!learner.ready || !learner.profile) {
    return (
      <main>
        {learner.ready ? (
          <Onboarding
            catalog={catalog}
            onStart={(displayName, trackId) =>
              learner.save({
                displayName,
                trackId,
                completedLessonIds: [],
                quizResults: {},
              })
            }
          />
        ) : (
          <p className="px-6 py-16 text-muted">Opening your desk…</p>
        )}
      </main>
    );
  }

  const profile = learner.profile;
  const track = catalog.tracks.find((item) => item.id === profile.trackId) ?? catalog.tracks[0];
  const lessons = publishedLessons(catalog);
  const done = lessons.filter((lesson) => profile.completedLessonIds.includes(lesson.id)).length;
  const continueHref =
    profile.lastSubjectId && profile.lastLessonId
      ? `/learn/${profile.lastSubjectId}/${profile.lastLessonId}`
      : firstLessonHref(catalog);

  return (
    <>
      <TopBar catalog={catalog} profile={profile} onTrackChange={learner.setTrack} />
      <main className="mx-auto max-w-[90rem] px-4 py-8 lg:px-6">
        <GuidedTour />
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
          <div className="rounded-[1.6rem] bg-spruce px-7 py-8 text-paper shadow-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-paper/70">{track.name}</p>
            <h1 className="mt-3 max-w-xl font-serif text-4xl leading-tight tracking-tight">
              {profile.displayName}, start with Pega or Python.
            </h1>
            <p className="mt-4 max-w-xl text-paper/85">{track.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={continueHref} className="rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
                Continue learning
              </Link>
              <Link href="/plan" className="rounded-full border border-paper/30 px-5 py-2.5 font-semibold">
                Build a skill plan
              </Link>
            </div>
          </div>
          <div className="rounded-[1.6rem] border border-line bg-card p-6">
            <p className="text-sm text-muted">Published lessons</p>
            <p className="mt-2 font-serif text-5xl tracking-tight">
              {done}
              <span className="text-2xl text-muted"> / {lessons.length}</span>
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-paper-deep">
              <div
                className="h-full rounded-full bg-spruce"
                style={{ width: `${lessons.length ? (done / lessons.length) * 100 : 0}%` }}
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">{track.scenario}</p>
            <button type="button" onClick={learner.clear} className="mt-4 text-sm font-semibold text-copper-deep">
              Switch learner
            </button>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {catalog.subjects.map((subject) => (
            <article key={subject.id} className="rounded-2xl border border-line bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">{subject.level}</p>
                <span className="rounded-full bg-mist px-2 py-0.5 text-xs font-semibold text-spruce">
                  {subject.status === "published" ? "Phase 1" : "Outlined"}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-2xl leading-tight">{subject.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{subject.summary}</p>
            </article>
          ))}
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-3xl tracking-tight">Featured paths</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {catalog.subjects
              .filter((subject) => subject.featured)
              .map((subject) => (
                <article key={subject.id} className="rounded-2xl border border-line bg-card p-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Phase 1</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{subject.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{subject.summary}</p>
                  <ol className="mt-4 space-y-2 text-sm">
                    {subject.modules.map((module) => (
                      <li key={module.id}>
                        <Link
                          href={`/learn/${subject.id}/${module.lessons.find((lesson) => lesson.status === "published")?.id ?? ""}`}
                          className="font-semibold text-spruce hover:text-copper-deep"
                        >
                          {module.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
          </div>
        </section>
        <section className="mt-10">
          <h2 className="font-serif text-3xl tracking-tight">Later track: data engineering</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">dbt and Snowflake stay in the catalog. They are no longer the default path.</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {catalog.subjects
              .find((subject) => subject.id === "data-engineering")
              ?.modules.map((module) => (
                <article key={module.id} className="rounded-2xl border border-line bg-card p-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">
                    {module.status === "published" ? "Written" : "Outline"}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{module.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{module.summary}</p>
                  <ol className="mt-4 space-y-2 text-sm">
                    {module.lessons.map((lesson) =>
                      lesson.status === "published" ? (
                        <li key={lesson.id}>
                          <Link
                            href={`/learn/${lesson.subjectId}/${lesson.id}`}
                            className="font-semibold text-spruce hover:text-copper-deep"
                          >
                            {profile.completedLessonIds.includes(lesson.id) ? "Done · " : ""}
                            {lesson.title}
                          </Link>
                        </li>
                      ) : (
                        <li key={lesson.id} className="text-muted">
                          {lesson.title}
                        </li>
                      ),
                    )}
                  </ol>
                </article>
              ))}
          </div>
        </section>
      </main>
    </>
  );
}

function Onboarding({
  catalog,
  onStart,
}: {
  catalog: PublicCatalog;
  onStart: (name: string, trackId: TrackId) => void;
}) {
  const [name, setName] = useState("");
  const [trackId, setTrackId] = useState<TrackId>("employee");
  const [error, setError] = useState("");

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(18rem,0.9fr)_minmax(0,1.1fr)]">
      <section className="flex flex-col justify-between bg-spruce px-8 py-10 text-paper lg:px-12">
        <div className="flex items-center gap-3">
          <Mark />
          <div>
            <p className="font-serif text-2xl leading-none">CoachSphere</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-paper/70">P2P Softtek LLC</p>
          </div>
        </div>
        <div className="max-w-md py-12">
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight">Pega and Python, coached.</h1>
          <p className="mt-5 text-lg leading-8 text-paper/85">
            Phase 1 features Pega platform work and Python, from a first case or a first function through a sprint plan. dbt and Snowflake stay available as a later track.
          </p>
        </div>
        <p className="text-sm text-paper/70">Labs on a real warehouse arrive in Phase 2.</p>
      </section>
      <section className="px-6 py-10 lg:px-14 lg:py-16">
        <form
          className="mx-auto max-w-xl"
          onSubmit={(event) => {
            event.preventDefault();
            if (!name.trim()) {
              setError("Add your name so the coach knows who it is talking to.");
              return;
            }
            onStart(name.trim(), trackId);
          }}
        >
          <p className="text-xs uppercase tracking-[0.16em] text-muted">P2P Softtek LLC</p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight">Tracks and certificates</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Python, Pega BSA, Pega CSA, and Agentic AI each end in a P2P Softtek certificate after an 80 percent final. Cloud and DevOps and dbt have the same path. A passing capstone is averaged into that track score.
          </p>
          <h3 className="mt-8 font-serif text-3xl tracking-tight">Who is learning?</h3>
          <label className="mt-8 block text-sm font-semibold" htmlFor="learner-name">
            Name
          </label>
          <input
            id="learner-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            className="mt-2 w-full rounded-2xl border border-line bg-card px-4 py-3"
            placeholder="Your name"
          />
          <fieldset className="mt-8">
            <legend className="text-sm font-semibold">Track</legend>
            <div className="mt-3 grid gap-3">
              {catalog.tracks.map((track) => (
                <label
                  key={track.id}
                  className={`block cursor-pointer rounded-2xl border px-4 py-4 ${
                    trackId === track.id ? "border-spruce bg-mist" : "border-line bg-card"
                  }`}
                >
                  <input
                    type="radio"
                    name="track"
                    value={track.id}
                    checked={trackId === track.id}
                    onChange={() => setTrackId(track.id)}
                    className="mr-2"
                  />
                  <span className="font-semibold">{track.name}</span>
                  <span className="mt-1 block pl-6 text-sm leading-6 text-muted">{track.summary}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {error ? <p className="mt-4 text-sm text-bad">{error}</p> : null}
          <button type="submit" className="mt-8 rounded-full bg-copper px-6 py-3 font-semibold text-paper">
            Enter the desk
          </button>
        </form>
      </section>
    </div>
  );
}
