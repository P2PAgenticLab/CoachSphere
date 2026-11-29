export const OFFLINE_KEY = "coachsphere.offline.v1";

export type SavedLesson = {
  subjectId: string;
  lessonId: string;
  title: string;
  body: string;
};

export function saveOfflineLesson(current: SavedLesson[], lesson: SavedLesson): SavedLesson[] {
  const rest = current.filter((item) => !(item.subjectId === lesson.subjectId && item.lessonId === lesson.lessonId));
  return [lesson, ...rest];
}

export function readOfflineLessons(raw: string | null): SavedLesson[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as SavedLesson[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.subjectId && item.lessonId && item.body);
  } catch {
    return [];
  }
}
