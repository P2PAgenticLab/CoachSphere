import { HomeScreen } from "@/components/home-screen";
import { getCatalog } from "@/lib/content/cached";
import { toPublicCatalog } from "@/lib/content/public";
import { loadRoleSources } from "@/lib/plan/role-sources";

export default async function HomePage() {
  const catalog = await getCatalog();
  return <HomeScreen catalog={toPublicCatalog(catalog)} roleSources={loadRoleSources()} />;
}
