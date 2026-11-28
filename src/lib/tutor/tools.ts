import { tool } from "ai";
import { z } from "zod";
import { quizPrompts } from "../content/public";
import type { Catalog, PublishedLesson } from "../content/types";
import type { TutorContext } from "./instructions";

export function createTutorTools(catalog: Catalog, context: TutorContext) {
  const completed = new Set(context.completedLessonIds);

  return {
    lookupCurriculum: tool({
      description:
        "List CoachSphere subjects, modules, and lessons, including which published lessons this learner has completed. Outlined lessons are not written yet.",
      inputSchema: z.object({
        subjectId: z.string().optional().describe("Limit the list to one subject id."),
      }),
      execute: async ({ subjectId }) => {
        const subjects = catalog.subjects.filter((subject) => !subjectId || subject.id === subjectId);
        if (subjects.length === 0) {
          return { error: `No subject named ${subjectId}.` };
        }
        return {
          subjects: subjects.map((subject) => ({
            id: subject.id,
            title: subject.title,
            status: subject.status,
            level: subject.level,
            modules: subject.modules.map((module) => ({
              id: module.id,
              title: module.title,
              status: module.status,
              lessons: module.lessons.map((lesson) => ({
                id: lesson.id,
                title: lesson.title,
                status: lesson.status,
                exercise: lesson.exercise,
                completed: lesson.status === "published" && completed.has(lesson.id),
              })),
            })),
          })),
        };
      },
    }),
    readLesson: tool({
      description:
        "Read a published lesson's teaching notes. Does not include quiz answers. Use this before explaining a lesson you have not already read.",
      inputSchema: z.object({
        subjectId: z.string(),
        lessonId: z.string(),
      }),
      execute: async ({ subjectId, lessonId }) => {
        const lesson = findPublished(catalog, subjectId, lessonId);
        if (!lesson) {
          return { error: `No published lesson ${subjectId}/${lessonId}.` };
        }
        return {
          id: lesson.id,
          title: lesson.title,
          summary: lesson.summary,
          exercise: lesson.exercise,
          objectives: lesson.objectives,
          trackNote: lesson.trackNotes[context.track.id],
          body: lesson.body,
          lab: lesson.lab ?? null,
        };
      },
    }),
    quizLearner: tool({
      description:
        "Get quiz prompts for a published lesson. Answer keys are omitted so you can quiz the learner yourself.",
      inputSchema: z.object({
        subjectId: z.string(),
        lessonId: z.string(),
      }),
      execute: async ({ subjectId, lessonId }) => {
        const lesson = findPublished(catalog, subjectId, lessonId);
        if (!lesson) {
          return { error: `No published lesson ${subjectId}/${lessonId}.` };
        }
        return {
          lessonId: lesson.id,
          title: lesson.title,
          questions: quizPrompts(lesson),
        };
      },
    }),
  };
}

function findPublished(
  catalog: Catalog,
  subjectId: string,
  lessonId: string,
): PublishedLesson | null {
  const subject = catalog.subjects.find((item) => item.id === subjectId);
  if (!subject) return null;
  for (const courseModule of subject.modules) {
    const lesson = courseModule.lessons.find((item) => item.id === lessonId);
    if (lesson?.status === "published") return lesson;
  }
  return null;
}
