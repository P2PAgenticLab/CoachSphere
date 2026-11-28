import { gradeQuiz } from "../grading/grade";
import type { Quiz } from "../content/types";

export const DAILY_QUESTION_COUNT = 10;
export const DAILY_PASS_RATIO = 0.7;

export type DailyResult = {
  questionId: string;
  correct: boolean;
  explanation: string;
  feedback: string;
};

export type DailyGrade = {
  correct: number;
  total: number;
  score: number;
  passed: boolean;
  results: DailyResult[];
};

export type StudyDay = {
  day: number;
  topic: string;
  repeated: boolean;
};

export function gradeDailyQuiz(quiz: Quiz, answers: Record<string, string>): DailyGrade {
  if (quiz.questions.length !== DAILY_QUESTION_COUNT) {
    throw new Error(`A daily quiz needs ${DAILY_QUESTION_COUNT} questions`);
  }
  const graded = gradeQuiz(quiz, answers);
  const score = graded.correct / graded.total;
  return {
    correct: graded.correct,
    total: graded.total,
    score,
    passed: score >= DAILY_PASS_RATIO,
    results: graded.results.map((result) => ({
      questionId: result.questionId,
      correct: result.correct,
      explanation: result.explanation,
      feedback: result.feedback,
    })),
  };
}

export function adaptSchedule(days: StudyDay[], finishedDay: number, grade: DailyGrade): StudyDay[] {
  return days.map((day) => {
    if (day.day !== finishedDay + 1) return day;
    if (grade.passed) {
      return day;
    }
    const current = days.find((item) => item.day === finishedDay);
    return {
      day: day.day,
      topic: current?.topic ?? day.topic,
      repeated: true,
    };
  });
}
