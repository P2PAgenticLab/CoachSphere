import type { PublicQuestion } from "../content/types";
import { coursesForRole, type AcademyCourse } from "./academy";
import { questionsForDay } from "../grading/variety";
import { DAILY_PASS_RATIO, adaptSchedule, type DailyGrade, type StudyDay } from "./daily";
import type { PersonalPlan } from "./personal";

export type SprintDay = {
  id: string;
  week: number;
  day: number;
  topic: string;
  lessonTitle: string;
  lessonHref: string;
  subjectId: string;
  lessonId: string;
  course?: AcademyCourse;
  questions: PublicQuestion[];
};

export function roleIdFromTitle(title: string): string {
  const value = title.toLowerCase();
  if (value.includes("bsa") || value.includes("business architect")) return "pega-bsa";
  if (value.includes("cssa") || value.includes("senior system")) return "pega-cssa";
  if (value.includes("lsa") || value.includes("lead system")) return "pega-lsa";
  if (value.includes("csa") || value.includes("system architect")) return "pega-csa";
  if (value.includes("python") || value.includes("backend")) return "python-developer";
  return "pega-bsa";
}

export function buildSprintDays(
  plan: PersonalPlan,
  courses: AcademyCourse[],
  quizzes: Record<string, PublicQuestion[]>,
): SprintDay[] {
  const matches = coursesForRole(courses, roleIdFromTitle(plan.targetRole));
  const days: SprintDay[] = [];
  const seen: string[] = [];
  for (const sprint of plan.sprints) {
    for (const task of sprint.tasks) {
      if (task.kind !== "lesson" || !task.subjectId || !task.lessonId) continue;
      const key = `${task.subjectId}/${task.lessonId}`;
      const course = matches.length ? matches[days.length % matches.length] : undefined;
      days.push({
        id: task.id,
        week: sprint.week,
        day: days.length + 1,
        topic: task.title,
        lessonTitle: task.title,
        lessonHref: `/learn/${task.subjectId}/${task.lessonId}`,
        subjectId: task.subjectId,
        lessonId: task.lessonId,
        course,
        questions: questionsForDay(quizzes[key] ?? [], `${plan.createdAt}:${days.length}`, seen, 10),
      });
      for (const question of days[days.length - 1]?.questions ?? []) seen.push(question.id);
    }
  }
  return days;
}

export function dashboardQuizBody(day: Pick<SprintDay, "week" | "day" | "topic">, correct: number, total: number) {
  return {
    topic: day.topic,
    correct,
    total,
    day_label: `Sprint ${day.week} day ${day.day}`,
  };
}

export function nextDayReview(days: StudyDay[], finishedDay: number, correct: number, total: number): { days: StudyDay[]; message: string } {
  const score = total > 0 ? correct / total : 0;
  const grade: DailyGrade = {
    correct,
    total,
    score,
    passed: score >= DAILY_PASS_RATIO,
    results: [],
  };
  const updated = adaptSchedule(days, finishedDay, grade);
  const tomorrow = updated.find((day) => day.day === finishedDay + 1);
  if (!grade.passed && tomorrow?.repeated) {
    return { days: updated, message: `Tomorrow reviews ${tomorrow.topic} again.` };
  }
  return { days: updated, message: tomorrow ? `Tomorrow moves on to ${tomorrow.topic}.` : "That was the last day of this plan." };
}
