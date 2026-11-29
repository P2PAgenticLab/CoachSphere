import type { MonthlyPlan, MonthSession } from "./monthly";

export type AcademyCourse = {
  id: string;
  name: string;
  url: string;
  durationHours: number;
  level: string;
  roles: string[];
};

export type PlannedSession = MonthSession & { course?: AcademyCourse };

export function coursesForRole(courses: AcademyCourse[], roleId: string): AcademyCourse[] {
  return courses.filter((course) => course.roles.includes(roleId));
}

export type AcademyMonthPlan = Omit<MonthlyPlan, "sessions"> & { sessions: PlannedSession[] };

export function assignAcademyCourses(plan: MonthlyPlan, courses: AcademyCourse[], roleId: string): AcademyMonthPlan {
  const matches = coursesForRole(courses, roleId);
  return {
    ...plan,
    sessions: plan.sessions.map((session, index) => ({
      ...session,
      course: matches.length ? matches[index % matches.length] : undefined,
    })),
  };
}
