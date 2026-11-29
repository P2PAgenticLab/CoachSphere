import type {
  Catalog,
  LessonSummary,
  PublicCatalog,
  PublicLesson,
  PublicQuestion,
  PublishedLesson,
} from "./types";

export function toPublicQuestion(question: PublishedLesson["quiz"]["questions"][number]): PublicQuestion {
  if (question.type === "multiple_choice" || question.type === "scenario" || question.type === "multi_select") {
    const choices = question.choices.map((choice) => ({ id: choice.id, text: choice.text }));
    if (question.type === "scenario") {
      return { id: question.id, type: "scenario", prompt: question.prompt, scenario: question.scenario, choices };
    }
    if (question.type === "multi_select") {
      return { id: question.id, type: "multi_select", prompt: question.prompt, choices };
    }
    return { id: question.id, type: "multiple_choice", prompt: question.prompt, choices };
  }

  return {
    id: question.id,
    type: "short_answer",
    prompt: question.prompt,
  };
}

export function toPublicLesson(lesson: PublishedLesson): PublicLesson {
  return {
    id: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    subjectId: lesson.subjectId,
    moduleId: lesson.moduleId,
    durationMinutes: lesson.durationMinutes,
    exercise: lesson.exercise,
    objectives: lesson.objectives,
    trackNotes: lesson.trackNotes,
    body: lesson.body,
    lab: lesson.lab,
    codingLabs: lesson.codingLabs,
    quiz: lesson.quiz.questions.map(toPublicQuestion),
  };
}

export function toLessonSummary(lesson: Catalog["subjects"][number]["modules"][number]["lessons"][number]): LessonSummary {
  return {
    id: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    subjectId: lesson.subjectId,
    moduleId: lesson.moduleId,
    durationMinutes: lesson.durationMinutes,
    exercise: lesson.exercise,
    checkpoint: lesson.checkpoint,
    planMonth: lesson.planMonth,
    skillIds: lesson.skillIds,
    status: lesson.status,
    lab: lesson.lab,
    hasWorkedExample: lesson.status === "published" && /^## Worked example\s*$/m.test(lesson.body),
  };
}

export function toPublicCatalog(catalog: Catalog): PublicCatalog {
  return {
    tracks: catalog.tracks,
    subjects: catalog.subjects.map((subject) => ({
      id: subject.id,
      title: subject.title,
      summary: subject.summary,
      status: subject.status,
      level: subject.level,
      order: subject.order,
      featured: subject.featured,
      modules: subject.modules.map((module) => ({
        id: module.id,
        title: module.title,
        summary: module.summary,
        status: module.status,
        subjectId: module.subjectId,
        lessons: module.lessons.map(toLessonSummary),
      })),
    })),
  };
}

export function quizPrompts(lesson: PublishedLesson) {
  return lesson.quiz.questions.map((question) => {
    if (question.type === "multiple_choice") {
      return {
        id: question.id,
        type: question.type,
        prompt: question.prompt,
        choices: question.choices.map((choice) => choice.text),
      };
    }
    return {
      id: question.id,
      type: question.type,
      prompt: question.prompt,
    };
  });
}
