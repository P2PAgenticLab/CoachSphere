import fs from "node:fs";
import path from "node:path";
import type { z } from "zod";
import {
  codingLabsFileSchema,
  lessonFileSchema,
  moduleFileSchema,
  outlinedSubjectSchema,
  publishedSubjectSchema,
  tracksFileSchema,
} from "./schema";
import type {
  AnyLesson,
  Catalog,
  CodingLab,
  Module,
  OutlinedLesson,
  PublishedLesson,
  Subject,
  Track,
} from "./types";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const MIN_BODY_CHARS = 1000;

function readJson(file: string): unknown {
  let raw: string;
  try {
    raw = fs.readFileSync(file, "utf8");
  } catch (error) {
    throw new Error(
      `Could not read ${displayPath(file)}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch (error) {
    throw new Error(
      `${displayPath(file)} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

function parseFile<T>(file: string, schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("; ");
    throw new Error(`${displayPath(file)} is invalid: ${details}`);
  }
  return result.data;
}

function displayPath(file: string): string {
  return path.relative(process.cwd(), file);
}

function toSummary(lesson: AnyLesson) {
  return {
    id: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    subjectId: lesson.subjectId,
    moduleId: lesson.moduleId,
    durationMinutes: lesson.durationMinutes,
    exercise: lesson.exercise,
    status: lesson.status,
    lab: lesson.lab,
  };
}

export function loadCatalog(): Catalog {
  const tracks = parseFile(
    path.join(CONTENT_ROOT, "tracks.json"),
    tracksFileSchema,
    readJson(path.join(CONTENT_ROOT, "tracks.json")),
  ) as Track[];

  const subjectsRoot = path.join(CONTENT_ROOT, "subjects");
  const entries = fs
    .readdirSync(subjectsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory());

  const subjects = entries.map((entry) => loadSubject(path.join(subjectsRoot, entry.name)));
  subjects.sort((left, right) => left.order - right.order || left.id.localeCompare(right.id));

  const lessonIds = new Set<string>();
  for (const subject of subjects) {
    const moduleIds = new Set<string>();
    for (const courseModule of subject.modules) {
      if (moduleIds.has(courseModule.id)) {
        throw new Error(`Duplicate module id "${courseModule.id}" in subject "${subject.id}"`);
      }
      moduleIds.add(courseModule.id);
      for (const lesson of courseModule.lessons) {
        const key = `${subject.id}/${lesson.id}`;
        if (lessonIds.has(key)) {
          throw new Error(`Duplicate lesson id "${lesson.id}" in subject "${subject.id}"`);
        }
        lessonIds.add(key);
      }
    }
  }

  const trackIds = tracks.map((track) => track.id);
  for (const required of ["employee", "client", "student"] as const) {
    if (!trackIds.includes(required)) {
      throw new Error(`tracks.json is missing the ${required} track`);
    }
  }

  return { tracks, subjects };
}

function loadSubject(directory: string): Subject {
  const file = path.join(directory, "subject.json");
  const data = readJson(file);
  const status = readStatus(data, file);

  if (status === "outlined") {
    const parsed = parseFile(file, outlinedSubjectSchema, data);
    if (parsed.id !== path.basename(directory)) {
      throw new Error(`${displayPath(file)} id "${parsed.id}" does not match its folder`);
    }
    return {
      id: parsed.id,
      title: parsed.title,
      summary: parsed.summary,
      status: "outlined",
      level: parsed.level,
        order: parsed.order,
        featured: false,
        modules: parsed.modules.map((module) => ({
        id: module.id,
        title: module.title,
        summary: module.summary,
        status: "outlined" as const,
        subjectId: parsed.id,
        lessons: module.lessons.map((lesson) => outlinedLesson(parsed.id, module.id, lesson)),
      })),
    };
  }

  const parsed = parseFile(file, publishedSubjectSchema, data);
  if (parsed.id !== path.basename(directory)) {
    throw new Error(`${displayPath(file)} id "${parsed.id}" does not match its folder`);
  }

  return {
    id: parsed.id,
    title: parsed.title,
    summary: parsed.summary,
    status: "published",
    level: parsed.level,
      order: parsed.order,
      featured: parsed.featured ?? false,
      modules: parsed.modules.map((folderName) =>
      loadModule(parsed.id, path.join(directory, "modules", folderName)),
    ),
  };
}

function loadModule(subjectId: string, directory: string): Module {
  const file = path.join(directory, "module.json");
  const parsed = parseFile(file, moduleFileSchema, readJson(file));

  if (parsed.status === "outlined") {
    const lessons = parsed.lessons.map((lesson) => {
      if (typeof lesson === "string") {
        throw new Error(`${displayPath(file)} is outlined, so lessons must be objects`);
      }
      return outlinedLesson(subjectId, parsed.id, lesson);
    });
    return {
      id: parsed.id,
      title: parsed.title,
      summary: parsed.summary,
      status: "outlined",
      subjectId,
      lessons,
    };
  }

  const lessons = parsed.lessons.map((lesson) => {
    if (typeof lesson !== "string") {
      throw new Error(
        `${displayPath(file)} is published, so each lesson must be a file id string`,
      );
    }
    return loadPublishedLesson(subjectId, parsed.id, directory, lesson);
  });

  return {
    id: parsed.id,
    title: parsed.title,
    summary: parsed.summary,
    status: "published",
    subjectId,
    lessons,
  };
}

function loadPublishedLesson(
  subjectId: string,
  moduleId: string,
  moduleDirectory: string,
  lessonId: string,
): PublishedLesson {
  const jsonFile = path.join(moduleDirectory, "lessons", `${lessonId}.json`);
  const markdownFile = path.join(moduleDirectory, "lessons", `${lessonId}.md`);
  const parsed = parseFile(jsonFile, lessonFileSchema, readJson(jsonFile));

  if (parsed.id !== lessonId) {
    throw new Error(`${displayPath(jsonFile)} id "${parsed.id}" does not match its file name`);
  }

  if (!fs.existsSync(markdownFile)) {
    throw new Error(`Missing lesson body ${displayPath(markdownFile)}`);
  }

  const body = fs.readFileSync(markdownFile, "utf8").trim();
  if (body.length < MIN_BODY_CHARS) {
    throw new Error(
      `${displayPath(markdownFile)} is too short (${body.length} characters). Write the lesson, do not leave a stub.`,
    );
  }

  if (parsed.exercise && !/try this/i.test(body)) {
    throw new Error(`${displayPath(markdownFile)} is an exercise lesson and needs a "Try this" section`);
  }

  for (const question of parsed.quiz.questions) {
    if (question.type === "short_answer" && body.includes(question.sampleAnswer.trim())) {
      throw new Error(
        `${displayPath(markdownFile)} contains the sample answer for "${question.id}". Keep the worked example distinct from the quiz answer.`,
      );
    }
  }

  return {
    id: parsed.id,
    title: parsed.title,
    summary: parsed.summary,
    subjectId,
    moduleId,
    durationMinutes: parsed.durationMinutes,
    exercise: parsed.exercise,
    checkpoint: parsed.checkpoint ?? false,
    planMonth: parsed.planMonth === 2 ? 2 : 1,
    skillIds: parsed.skillIds ?? [],
    status: "published",
    objectives: parsed.objectives,
    trackNotes: parsed.trackNotes,
    body,
    lab: parsed.lab,
    codingLabs: subjectId === "python" ? codingLabsFor(parsed.id) : undefined,
    quiz: parsed.quiz,
  };
}

function codingLabsFor(lessonId: string): CodingLab[] {
  const found = readCodingLabs()[lessonId];
  if (!found) {
    throw new Error(`Python lesson "${lessonId}" needs at least two coding labs`);
  }
  return found;
}

function readCodingLabs(): Record<string, CodingLab[]> {
  const file = path.join(CONTENT_ROOT, "subjects", "python", "coding-labs.json");
  return parseFile(file, codingLabsFileSchema, readJson(file));
}

function outlinedLesson(
  subjectId: string,
  moduleId: string,
  lesson: {
    id: string;
    title: string;
    summary: string;
    durationMinutes?: number;
    exercise?: boolean;
    lab?: OutlinedLesson["lab"];
  },
): OutlinedLesson {
  return {
    id: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    subjectId,
    moduleId,
    durationMinutes: lesson.durationMinutes ?? 20,
    exercise: lesson.exercise ?? false,
    status: "outlined",
    lab: lesson.lab,
  };
}

function readStatus(data: unknown, file: string): "published" | "outlined" {
  if (!data || typeof data !== "object" || !("status" in data)) {
    throw new Error(`${displayPath(file)} is missing status`);
  }
  const status = (data as { status: unknown }).status;
  if (status !== "published" && status !== "outlined") {
    throw new Error(`${displayPath(file)} has an unknown status`);
  }
  return status;
}

export function loadLesson(subjectId: string, lessonId: string): PublishedLesson | null {
  const lesson = findLesson(loadCatalog(), subjectId, lessonId);
  return lesson?.status === "published" ? lesson : null;
}

export function findLesson(
  catalog: Catalog,
  subjectId: string,
  lessonId: string,
): AnyLesson | null {
  const subject = catalog.subjects.find((item) => item.id === subjectId);
  if (!subject) return null;
  for (const courseModule of subject.modules) {
    const lesson = courseModule.lessons.find((item) => item.id === lessonId);
    if (lesson) return lesson;
  }
  return null;
}

export function listPublishedLessons(catalog: Catalog): PublishedLesson[] {
  return catalog.subjects.flatMap((subject) =>
    subject.modules.flatMap((module) =>
      module.lessons.filter((lesson): lesson is PublishedLesson => lesson.status === "published"),
    ),
  );
}

export function summarizeLesson(lesson: AnyLesson) {
  return toSummary(lesson);
}
