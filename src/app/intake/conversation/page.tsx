import type { Metadata } from "next";
import { ConversationIntake } from "@/components/conversation-intake";
import { getCatalog } from "@/lib/content/cached";
import { toPublicCatalog } from "@/lib/content/public";

export const metadata: Metadata = { title: "Conversational intake" };

export default async function ConversationPage() {
  const catalog = await getCatalog();
  return <ConversationIntake catalog={toPublicCatalog(catalog)} />;
}
