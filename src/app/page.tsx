import { HomeScreen } from "@/components/home-screen";
import { getCatalog } from "@/lib/content/cached";
import { toPublicCatalog } from "@/lib/content/public";

export default async function HomePage() {
  const catalog = await getCatalog();
  return <HomeScreen catalog={toPublicCatalog(catalog)} />;
}
