"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch, readToken } from "@/lib/auth/client";
import type { PublicCatalog } from "@/lib/content/types";
import type { LearnerProfile } from "@/lib/progress/profile";
import { isLocale, translate } from "@/lib/i18n/messages";
import { setStoredLocale, useLocale } from "@/lib/i18n/use-locale";

export function TopBar({
  catalog,
  profile,
  onTrackChange,
}: {
  catalog: PublicCatalog;
  profile: LearnerProfile;
  onTrackChange: (trackId: LearnerProfile["trackId"]) => void;
}) {
  const continueHref = profile.lastSubjectId && profile.lastLessonId
    ? `/learn/${profile.lastSubjectId}/${profile.lastLessonId}`
    : firstLessonHref(catalog);
  const locale = useLocale();
  const [dueReviews, setDueReviews] = useState<number | null>(null);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  useEffect(() => {
    if (!readToken()) return;
    apiFetch("/v1/me/reviews")
      .then(async (response) => {
        if (!response.ok) return;
        const body = (await response.json()) as { cards: unknown[] };
        setDueReviews(body.cards.length);
      })
      .catch(() => setDueReviews(null));
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-30 focus:rounded-full focus:bg-spruce focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-5 gap-y-3 px-4 py-3 lg:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <Mark />
          <span>
            <span className="block font-serif text-xl leading-none tracking-tight">CoachSphere</span>
            <span className="text-xs uppercase tracking-[0.16em] text-muted">P2P Softtek</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
          <Link href={continueHref} className="hover:text-copper-deep">
            Lessons
          </Link>
          <Link href="/coach" className="hover:text-copper-deep">
            Coach
          </Link>
          <Link href="/plan" className="hover:text-copper-deep">
            Plan
          </Link>
          <Link href="/intake" className="hover:text-copper-deep">
            Intake
          </Link>
          <Link href="/intake/conversation" className="hover:text-copper-deep">
            Conversation
          </Link>
          <Link href="/dashboard" className="hover:text-copper-deep">
            Dashboard
          </Link>
          <Link href="/reviews" className="hover:text-copper-deep">
            {dueReviews ? `Reviews (${dueReviews})` : "Reviews"}
          </Link>
          <Link href="/notifications" className="hover:text-copper-deep">
            Notifications
          </Link>
          <Link href="/profile" className="hover:text-copper-deep">
            Profile
          </Link>
          <Link href="/progress" className="hover:text-copper-deep">
            Progress
          </Link>
        </nav>
        <div className="flex w-full flex-wrap items-center gap-3 sm:ml-auto sm:w-auto">
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted">Track</span>
            <select
              aria-label="Learner track"
              value={profile.trackId}
              onChange={(event) => onTrackChange(event.target.value as LearnerProfile["trackId"])}
              className="rounded-full border border-line bg-card px-3 py-1.5"
            >
              {catalog.tracks.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">{translate(locale, "language")}</span>
            <select
              aria-label={translate(locale, "language")}
              value={locale}
              onChange={(event) => {
                const next = event.target.value;
                if (!isLocale(next)) return;
                setStoredLocale(next);
              }}
              className="rounded-full border border-line bg-card px-3 py-1.5"
            >
              <option value="en">{translate(locale, "english")}</option>
              <option value="te">{translate(locale, "telugu")}</option>
              <option value="hi">{translate(locale, "hindi")}</option>
            </select>
          </label>
          <span className="rounded-full bg-spruce px-3 py-1 text-sm text-paper">{profile.displayName}</span>
        </div>
      </div>
    </header>
  );
}

export function Mark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" className="shrink-0">
      <rect width="36" height="36" rx="10" fill="#143f3c" />
      <circle cx="18" cy="18" r="8" fill="none" stroke="#f3efe4" strokeWidth="1.6" />
      <path d="M18 8.5 L20.2 16.2 L18 18 L15.8 16.2 Z" fill="#c4622d" />
      <circle cx="18" cy="18" r="1.6" fill="#f3efe4" />
    </svg>
  );
}

export function firstLessonHref(catalog: PublicCatalog): string {
  for (const subject of catalog.subjects) {
    for (const courseModule of subject.modules) {
      for (const lesson of courseModule.lessons) {
        if (lesson.status === "published") return `/learn/${subject.id}/${lesson.id}`;
      }
    }
  }
  return "/";
}

export function publishedLessons(catalog: PublicCatalog) {
  return catalog.subjects.flatMap((subject) =>
    subject.modules.flatMap((module) => module.lessons.filter((lesson) => lesson.status === "published")),
  );
}
