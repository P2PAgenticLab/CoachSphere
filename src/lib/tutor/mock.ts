import type { PublishedLesson, QuizQuestion, Track } from "../content/types";
import { classifyLearnerIntent, shouldWithholdSolution, type LearnerIntent } from "./policy";

export type MockTurn = {
  role: "user" | "assistant" | "system";
  text: string;
};

export type MockTutorInput = {
  displayName: string;
  track: Track;
  lesson: PublishedLesson | null;
  completedCount: number;
  publishedCount: number;
  history: MockTurn[];
  plan?: {
    goalTitle: string;
    currentTitle?: string;
    remainingPublished: number;
  };
};

export function buildMockTutorReply(input: MockTutorInput): string {
  const name = input.displayName.trim() || "there";
  const lastUser = [...input.history].reverse().find((turn) => turn.role === "user");
  const previousCoach = [...input.history].reverse().find((turn) => turn.role === "assistant");
  const text = lastUser?.text ?? "";
  const intent = classifyLearnerIntent(text);
  const opener = trackOpener(input.track, name);

  if (
    input.lesson &&
    previousCoach?.text.includes("Reply with the letter") &&
    intent !== "quiz" &&
    looksLikeChoice(text)
  ) {
    return gradeMockChoice(input.lesson, text, opener);
  }

  if (/\b(skill plan|my plan|what should i (study|learn) next)\b/.test(text.toLowerCase())) {
    if (!input.plan) {
      return `${opener} You do not have a skill plan yet. Open Plan, pick a goal such as the dbt fundamentals module, and I will coach the current step.`;
    }
    return `${opener} Your plan is “${input.plan.goalTitle}.” ${input.plan.currentTitle ? `The current step is ${input.plan.currentTitle}.` : "The published steps are done."} ${input.plan.remainingPublished} published lesson${input.plan.remainingPublished === 1 ? "" : "s"} still ahead.`;
  }

  if (intent === "progress") {
    return [
      opener,
      `You have marked ${input.completedCount} of ${input.publishedCount} published lessons complete.`,
      input.plan?.currentTitle ? `Your plan’s current step is ${input.plan.currentTitle}.` : "",
      input.lesson
        ? `You are on “${input.lesson.title}.” ${input.lesson.exercise ? "This one has an exercise, so I will hint rather than hand you the finished SQL." : "Ask me to quiz you when you want to check it."}`
        : "Open a lesson from the data engineering subject when you want to go deeper. The other subjects are outlined and not written yet.",
    ].join(" ");
  }

  if (intent === "quiz") {
    return askMockQuestion(input, opener, text);
  }

  if (input.lesson && shouldWithholdSolution(input.lesson.exercise, intent)) {
    return hintForExercise(input.lesson, input.track, opener);
  }

  if (input.lesson) {
    return explainLesson(input.lesson, input.track, opener, intent);
  }

  return [
    opener,
    "Phase 1 is data engineering with dbt and Snowflake. The written modules cover dbt models, ref and source, materializations, tests, docs, and the Snowflake pieces you need to run that work: warehouses, databases and schemas, roles, loading, and time travel.",
    "Analytics engineering practice, agentic AI, cloud and DevOps, and interview readiness are outlined so the catalog can grow without a rewrite. They do not have lessons yet.",
    "Open a lesson and I will stay with that page.",
  ].join(" ");
}

function trackOpener(track: Track, name: string): string {
  if (track.id === "employee") {
    return `${name}, I'll keep this at the bar we use on a P2P delivery.`;
  }
  if (track.id === "client") {
    return `${name}, I'll stay with your team's tables and skip consultant shorthand.`;
  }
  return `${name}, I'll go one step at a time and point out what interviewers usually ask.`;
}

function hintForExercise(lesson: PublishedLesson, track: Track, opener: string): string {
  const task = extractTryThis(lesson.body);
  return [
    opener,
    `“${lesson.title}” is an exercise, so I will not write the finished answer.`,
    track.scenario,
    task ? `Work from this task: ${task}` : `Use the objectives: ${lesson.objectives[0]}`,
    `A useful next move: ${lesson.objectives[0]} Which part of that is still fuzzy?`,
  ].join(" ");
}

function explainLesson(
  lesson: PublishedLesson,
  track: Track,
  opener: string,
  intent: LearnerIntent,
): string {
  const paragraph = firstParagraph(lesson.body);
  return [
    opener,
    lesson.trackNotes[track.id],
    paragraph,
    intent === "explain"
      ? `If you want to check it, ask me to quiz you on ${lesson.title}.`
      : "Tell me which sentence you want to unpack.",
  ].join(" ");
}

function askMockQuestion(input: MockTutorInput, opener: string, text: string): string {
  if (!input.lesson) {
    return `${opener} Open a published lesson first. I quiz from the lesson on the page, and I do not invent a question bank for an outlined subject.`;
  }

  const questions = input.lesson.quiz.questions;
  const index = /\banother\b|\bnext\b/.test(text.toLowerCase()) ? 1 : 0;
  const question = pickQuizQuestion(questions, index);
  if (!question) {
    return `${opener} This lesson does not have a quiz yet.`;
  }

  if (question.type === "short_answer") {
    return `${opener} Short answer, from “${input.lesson.title}”: ${question.prompt} Write your attempt in a sentence or a query. I will respond to the idea, and the quiz panel can score it.`;
  }

  const letters = question.choices.map((choice, choiceIndex) => {
    const letter = String.fromCharCode(65 + choiceIndex);
    return `${letter}. ${choice.text}`;
  });
  return [
    `${opener} Question from “${input.lesson.title}”:`,
    question.prompt,
    ...letters,
    "Reply with the letter.",
  ].join("\n");
}

function pickQuizQuestion(questions: QuizQuestion[], index: number): QuizQuestion | undefined {
  const multipleChoice = questions.filter(
    (question): question is Extract<QuizQuestion, { type: "multiple_choice" }> =>
      question.type === "multiple_choice",
  );
  return multipleChoice[index] ?? multipleChoice[0] ?? questions[0];
}

function gradeMockChoice(lesson: PublishedLesson, text: string, opener: string): string {
  const question = lesson.quiz.questions.find((item) => item.type === "multiple_choice");
  if (!question || question.type !== "multiple_choice") {
    return `${opener} I do not have a multiple choice question on this lesson to score.`;
  }

  const letter = text.trim().slice(0, 1).toUpperCase();
  const byLetter = question.choices.find((_, index) => String.fromCharCode(65 + index) === letter);
  const byText = question.choices.find((choice) =>
    text.toLowerCase().includes(choice.text.toLowerCase().slice(0, 24)),
  );
  const selected = /^[A-D]$/i.test(text.trim()) ? byLetter : byText ?? byLetter;
  if (!selected) {
    return `${opener} Reply with A, B, C, or D and I will mark that question.`;
  }

  const correct = selected.id === question.correctChoiceId;
  return [
    opener,
    correct ? "Yes. That choice holds." : "Not quite. That choice does not hold.",
    question.explanation,
    "The quiz on this page scores the full set, including the short answer.",
  ].join(" ");
}

function looksLikeChoice(text: string): boolean {
  const trimmed = text.trim();
  return /^[A-D][.)]?$/i.test(trimmed) || trimmed.length < 280;
}

function extractTryThis(body: string): string {
  const match = body.match(/try this\s*\n+([\s\S]+?)(\n#{1,3} |\n$|$)/i);
  if (!match) return "";
  return match[1].replace(/\s+/g, " ").trim().slice(0, 420);
}

function firstParagraph(body: string): string {
  const blocks = body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block && !block.startsWith("#") && !block.startsWith("```") && !block.startsWith("###"));
  const paragraph = blocks[0] ?? "";
  return paragraph.replace(/\s+/g, " ").slice(0, 700);
}
