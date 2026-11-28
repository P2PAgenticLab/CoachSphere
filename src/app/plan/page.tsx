import type { Metadata } from "next";
import { PlanScreen } from "@/components/plan-screen";
import { getCatalog } from "@/lib/content/cached";
import { toPublicCatalog } from "@/lib/content/public";

export const metadata: Metadata = { title: "Skill plan" };

export default async function PlanPage() {
  const catalog = await getCatalog();
  return <PlanScreen catalog={toPublicCatalog(catalog)} />;
}
