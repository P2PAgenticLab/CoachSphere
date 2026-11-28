"use client";

import { useCallback, useEffect, useState } from "react";
import type { TrackId } from "@/lib/content/types";
import {
  LEARNER_EVENT,
  createBrowserLearnerStore,
  lessonResultKey,
  type LearnerProfile,
  type QuizRecord,
} from "@/lib/progress/profile";

type QuizRecordInput = Omit<QuizRecord, "updatedAt">;

export function useLearner() {
  const [profile, setProfile] = useState<LearnerProfile | null | undefined>(undefined);

  useEffect(() => {
    const store = createBrowserLearnerStore();
    const sync = () => setProfile(store.read());
    sync();
    window.addEventListener(LEARNER_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(LEARNER_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const save = useCallback((next: LearnerProfile) => {
    createBrowserLearnerStore().write(next);
    setProfile(next);
  }, []);

  const update = useCallback((patch: Partial<LearnerProfile>) => {
    setProfile((current) => {
      if (!current) return current;
      const next = { ...current, ...patch };
      createBrowserLearnerStore().write(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    createBrowserLearnerStore().clear();
    setProfile(null);
  }, []);

  const recordQuiz = useCallback((subjectId: string, lessonId: string, result: QuizRecordInput) => {
    setProfile((current) => {
      if (!current) return current;
      const key = lessonResultKey(subjectId, lessonId);
      const completed = new Set(current.completedLessonIds);
      if (result.passed) completed.add(lessonId);
      const next: LearnerProfile = {
        ...current,
        completedLessonIds: [...completed],
        lastSubjectId: subjectId,
        lastLessonId: lessonId,
        quizResults: {
          ...current.quizResults,
          [key]: { ...result, updatedAt: new Date().toISOString() },
        },
      };
      createBrowserLearnerStore().write(next);
      return next;
    });
  }, []);

  const markLesson = useCallback((subjectId: string, lessonId: string, complete: boolean) => {
    setProfile((current) => {
      if (!current) return current;
      const completed = new Set(current.completedLessonIds);
      if (complete) completed.add(lessonId);
      else completed.delete(lessonId);
      const next: LearnerProfile = {
        ...current,
        completedLessonIds: [...completed],
        lastSubjectId: subjectId,
        lastLessonId: lessonId,
      };
      createBrowserLearnerStore().write(next);
      return next;
    });
  }, []);

  const setTrack = useCallback((trackId: TrackId) => {
    update({ trackId });
  }, [update]);

  return {
    profile,
    ready: profile !== undefined,
    save,
    update,
    clear,
    recordQuiz,
    markLesson,
    setTrack,
  };
}
