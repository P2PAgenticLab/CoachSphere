import { loadCatalog, loadLesson } from "./load";

export async function getCatalog() {
  "use cache";
  return loadCatalog();
}

export async function getLesson(subjectId: string, lessonId: string) {
  "use cache";
  return loadLesson(subjectId, lessonId);
}
