import type { Metadata } from "next";
import { ProgressScreen } from "@/components/progress-screen";
import { getCatalog } from "@/lib/content/cached";
import { toPublicCatalog } from "@/lib/content/public";
import { loadRoleSources } from "@/lib/plan/role-sources";

export const metadata: Metadata = { title: "Progress" };

export default async function ProgressPage() {
  const catalog = await getCatalog();
  return <ProgressScreen catalog={toPublicCatalog(catalog)} roleSources={loadRoleSources()} />;
}
