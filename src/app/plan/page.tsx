import type { Metadata } from "next";
import { PlanScreen } from "@/components/plan-screen";
import { getCatalog } from "@/lib/content/cached";
import type { PublicQuestion } from "@/lib/content/types";
import { toPublicCatalog, toPublicQuestion } from "@/lib/content/public";
import type { AcademyCourse } from "@/lib/plan/academy";
import { loadRoleSources } from "@/lib/plan/role-sources";
import courses from "../../../content/catalog/pega-academy.json";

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
      roleSources={loadRoleSources()}
    />
  );
}
