import { TRACK_IDS, type TrackId } from "../content/types";

export const LEARNER_STORAGE_KEY = "coachsphere.learner.v1";
export const LEARNER_EVENT = "coachsphere-learner";

export type QuizRecord = {
  correct: number;
  total: number;
  passed: boolean;
  updatedAt: string;
};

export type LearnerProfile = {
  displayName: string;
  trackId: TrackId;
  completedLessonIds: string[];
  quizResults: Record<string, QuizRecord>;
  lastSubjectId?: string;
  lastLessonId?: string;
};

export interface LearnerStore {
  read(): LearnerProfile | null;
  write(profile: LearnerProfile): void;
  clear(): void;
}

export function parseProfile(raw: string | null): LearnerProfile | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<LearnerProfile>;
    if (!data || typeof data.displayName !== "string" || !data.displayName.trim()) return null;
    if (!isTrackId(data.trackId)) return null;
    return {
      displayName: data.displayName.trim().slice(0, 80),
      trackId: data.trackId,
      completedLessonIds: Array.isArray(data.completedLessonIds)
        ? data.completedLessonIds.filter((id): id is string => typeof id === "string")
        : [],
      quizResults: data.quizResults && typeof data.quizResults === "object" ? data.quizResults : {},
      lastSubjectId: typeof data.lastSubjectId === "string" ? data.lastSubjectId : undefined,
      lastLessonId: typeof data.lastLessonId === "string" ? data.lastLessonId : undefined,
    };
  } catch {
    return null;
  }
}

export function createMemoryLearnerStore(initial: string | null = null): LearnerStore {
  let raw = initial;
  return {
    read: () => parseProfile(raw),
    write: (profile) => {
      raw = JSON.stringify(profile);
    },
    clear: () => {
      raw = null;
    },
  };
}

export function createBrowserLearnerStore(): LearnerStore {
  return {
    read: () => parseProfile(window.localStorage.getItem(LEARNER_STORAGE_KEY)),
    write: (profile) => {
      window.localStorage.setItem(LEARNER_STORAGE_KEY, JSON.stringify(profile));
      window.dispatchEvent(new Event(LEARNER_EVENT));
    },
    clear: () => {
      window.localStorage.removeItem(LEARNER_STORAGE_KEY);
      window.dispatchEvent(new Event(LEARNER_EVENT));
    },
  };
}

export function lessonResultKey(subjectId: string, lessonId: string): string {
  return `${subjectId}/${lessonId}`;
}

function isTrackId(value: unknown): value is TrackId {
  return typeof value === "string" && TRACK_IDS.includes(value as TrackId);
}
