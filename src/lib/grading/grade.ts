import type { Quiz, QuizQuestion, ShortAnswerQuestion } from "../content/types";

export const PASS_RATIO = 2 / 3;

export type GradeResult = {
  questionId: string;
  correct: boolean;
  score: number;
  feedback: string;
  explanation: string;
  sampleAnswer?: string;
  answer: string;
};

export type QuizGrade = {
  results: GradeResult[];
  correct: number;
  total: number;
  passed: boolean;
};

export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/[`"'']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function compact(value: string): string {
  return normalizeAnswer(value).replace(/\s+/g, "");
}

export function keywordHits(answer: string, keywords: string[]): string[] {
  const normalized = normalizeAnswer(answer);
  const squeezed = compact(answer);
  return keywords.filter((keyword) => {
    const text = normalizeAnswer(keyword);
    return normalized.includes(text) || squeezed.includes(compact(keyword));
  });
}

export function gradeMultipleChoice(
  question: { id: string; choices: { id: string; text: string }[]; correctChoiceId: string; explanation: string },
  choiceId: string,
): GradeResult {
  const choice = question.choices.find((item) => item.id === choiceId);
  if (!choice) {
    return {
      questionId: question.id,
      correct: false,
      score: 0,
      feedback: "Choose one of the options before you submit.",
      explanation: question.explanation,
      answer: question.choices.find((item) => item.id === question.correctChoiceId)?.text ?? "",
    };
  }

  const correct = choice.id === question.correctChoiceId;
  return {
    questionId: question.id,
    correct,
    score: correct ? 1 : 0,
    feedback: correct
      ? "That choice matches the idea this question is checking."
      : `That choice does not hold. The stronger answer is the one described below.`,
    explanation: question.explanation,
    answer: question.choices.find((item) => item.id === question.correctChoiceId)?.text ?? "",
  };
}

export function gradeShortAnswerHeuristic(
  question: ShortAnswerQuestion,
  answer: string,
): GradeResult {
  const trimmed = answer.trim();
  if (!trimmed) {
    return {
      questionId: question.id,
      correct: false,
      score: 0,
      feedback: "This answer is blank. Put down a first attempt, even if you are unsure.",
      explanation: question.explanation,
      sampleAnswer: question.sampleAnswer,
      answer: question.sampleAnswer,
    };
  }

  const matched = keywordHits(trimmed, question.keywords);
  const missing = question.keywords.filter((keyword) => !matched.includes(keyword));
  const score = Math.round((matched.length / question.keywords.length) * 100) / 100;
  const correct = score >= PASS_RATIO;

  let feedback: string;
  if (matched.length === 0) {
    feedback = `This does not cover the ideas the rubric is looking for yet: ${missing.join(", ")}.`;
  } else if (missing.length > 0) {
    feedback = `You covered ${matched.join(", ")}. Still missing: ${missing.join(", ")}.`;
  } else {
    feedback = "That covers the ideas this question is checking.";
  }

  return {
    questionId: question.id,
    correct,
    score,
    feedback,
    explanation: question.explanation,
    sampleAnswer: question.sampleAnswer,
    answer: question.sampleAnswer,
  };
}

export function gradeMultiSelect(
  question: Extract<QuizQuestion, { type: "multi_select" }>,
  answer: string,
): GradeResult {
  const selected = new Set(
    answer
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  );
  const expected = new Set(question.correctChoiceIds);
  const correct = selected.size === expected.size && [...selected].every((id) => expected.has(id));
  return {
    questionId: question.id,
    correct,
    score: correct ? 1 : 0,
    feedback: correct ? "Those choices match." : "The selected set does not match.",
    explanation: question.explanation,
    answer: question.choices
      .filter((choice) => expected.has(choice.id))
      .map((choice) => choice.text)
      .join("; "),
  };
}

export function gradeQuestion(question: QuizQuestion, answer: string): GradeResult {
  if (question.type === "multiple_choice" || question.type === "scenario") {
    return gradeMultipleChoice(question, answer);
  }
  if (question.type === "multi_select") {
    return gradeMultiSelect(question, answer);
  }
  return gradeShortAnswerHeuristic(question, answer);
}

export function gradeQuiz(quiz: Quiz, answers: Record<string, string>): QuizGrade {
  const results = quiz.questions.map((question) => gradeQuestion(question, answers[question.id] ?? ""));
  const correct = results.filter((result) => result.correct).length;
  const total = results.length;
  return {
    results,
    correct,
    total,
    passed: total > 0 && correct / total >= PASS_RATIO,
  };
}
