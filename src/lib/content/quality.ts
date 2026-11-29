import fs from "node:fs";
import path from "node:path";
import { loadCatalog } from "./load";
import type { Catalog, QuizQuestion } from "./types";

const ACADEMY_URL = /^https:\/\/academy\.pega\.com(?:\/[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]*)?$/;

export function normalizePrompt(prompt: string): string {
  return prompt.trim().toLowerCase().replace(/\s+/g, " ").replace(/[.?!]+$/g, "");
}

export function academyUrlError(url: string): string | null {
  const trimmed = url.trim().replace(/[.,)]$/, "");
  if (!trimmed.includes("academy.pega.com")) return null;
  if (!ACADEMY_URL.test(trimmed)) return `Pega Academy URL is not well formed: ${trimmed}`;
  return null;
}

function keyError(question: QuizQuestion): string | null {
  if (question.type === "multiple_choice" || question.type === "scenario") {
    const matches = question.choices.filter((choice) => choice.id === question.correctChoiceId);
    if (matches.length !== 1) return `${question.id} needs one valid answer key`;
    return null;
  }
  if (question.type === "multi_select") {
    const ids = new Set(question.choices.map((choice) => choice.id));
    const keys = question.correctChoiceIds;
    if (keys.length < 2 || new Set(keys).size !== keys.length || keys.some((id) => !ids.has(id))) {
      return `${question.id} needs valid multi-select keys`;
    }
  }
  return null;
}

export function quizBankErrors(catalog: Catalog = loadCatalog()): string[] {
  const errors: string[] = [];
  const seen = new Map<string, string>();
  for (const subject of catalog.subjects) {
    if (subject.status !== "published") continue;
    for (const courseModule of subject.modules) {
      for (const lesson of courseModule.lessons) {
        if (lesson.status !== "published") continue;
        const questions = lesson.quiz.questions;
        if (questions.length !== 10) {
          errors.push(`${subject.id}/${lesson.id} has ${questions.length} questions, expected 10`);
        }
        for (const question of questions) {
          if (!question.explanation.trim()) errors.push(`${subject.id}/${lesson.id}/${question.id} is missing an explanation`);
          const key = keyError(question);
          if (key) errors.push(`${subject.id}/${lesson.id}/${key}`);
          const prompt = normalizePrompt(question.prompt);
          const where = `${subject.id}/${lesson.id}/${question.id}`;
          const prior = seen.get(`${subject.id}:${prompt}`);
          if (prior) errors.push(`${where} repeats a question in ${subject.id}: ${prior}`);
          else seen.set(`${subject.id}:${prompt}`, where);
        }
      }
    }
  }
  return errors;
}

export function academyUrlErrors(root = path.join(process.cwd(), "content")): string[] {
  const errors: string[] = [];
  const files = walk(root).filter((file) => file.endsWith(".json") || file.endsWith(".md"));
  const urlPattern = /https?:\/\/[^\s"'<>)]+/g;
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.match(urlPattern) ?? []) {
      const problem = academyUrlError(match);
      if (problem) errors.push(`${path.relative(process.cwd(), file)}: ${problem}`);
    }
  }
  return errors;
}

function walk(directory: string): string[] {
  const found: string[] = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}
