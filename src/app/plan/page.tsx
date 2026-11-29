import type { Metadata } from "next";
import { PlanScreen } from "@/components/plan-screen";
import { getCatalog } from "@/lib/content/cached";
import type { PublicQuestion } from "@/lib/content/types";
import { toPublicCatalog, toPublicQuestion } from "@/lib/content/public";
import type { AcademyCourse } from "@/lib/plan/academy";
import { LEARNER_ROLES, type RoleGoalSource } from "@/lib/plan/role-goals";
import { loadTaxonomy } from "@/lib/taxonomy/load";
import courses from "../../../content/catalog/pega-academy.json";

function roleSources(): RoleGoalSource[] {
  const roles = loadTaxonomy().roles;
  return LEARNER_ROLES.map((role) => {
    const found = roles.find((item) => item.id === role.id);
    return {
      ...role,
      summary: found?.summary ?? "",
      skillIds: found?.skills.map((skill) => skill.id) ?? [],
    };
  });
}

export const metadata: Metadata = { title: "Skill plan" };

export default async function PlanPage() {
  const catalog = await getCatalog();
  const quizzes: Record<string, PublicQuestion[]> = {};
  for (const subject of catalog.subjects) {
    for (const courseModule of subject.modules) {
      for (const lesson of courseModule.lessons) {
        if (lesson.status !== "published") continue;
        quizzes[`${subject.id}/${lesson.id}`] = lesson.quiz.questions.map(toPublicQuestion);
      }
    }
  }
  return (
    <PlanScreen
      catalog={toPublicCatalog(catalog)}
      academy={courses as AcademyCourse[]}
      quizzes={quizzes}
      roleSources={roleSources()}
    />
  );
}
