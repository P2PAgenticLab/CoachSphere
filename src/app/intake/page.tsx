import type { Metadata } from "next";
import { IntakeScreen } from "@/components/intake-screen";
import { getCatalog } from "@/lib/content/cached";
import { toPublicCatalog } from "@/lib/content/public";
import { getTaxonomy } from "@/lib/taxonomy/load";

export const metadata: Metadata = { title: "LinkedIn intake" };

export default async function IntakePage() {
  const [catalog, taxonomy] = await Promise.all([getCatalog(), getTaxonomy()]);
  return <IntakeScreen catalog={toPublicCatalog(catalog)} skills={taxonomy.skills} roles={taxonomy.roles} />;
}
