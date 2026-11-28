import type { Metadata } from "next";
import { CoachScreen } from "@/components/coach-screen";
import { getCatalog } from "@/lib/content/cached";
import { toPublicCatalog } from "@/lib/content/public";

export const metadata: Metadata = { title: "Coach" };

export default async function CoachPage() {
  const catalog = await getCatalog();
  return <CoachScreen catalog={toPublicCatalog(catalog)} />;
}
