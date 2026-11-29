import { getCatalog } from "@/lib/content/cached";
import { CATALOG_CACHE_CONTROL } from "@/lib/content/http-cache";
import { toPublicCatalog } from "@/lib/content/public";

export async function GET() {
  const catalog = await getCatalog();
  return Response.json(toPublicCatalog(catalog), {
    headers: { "Cache-Control": CATALOG_CACHE_CONTROL },
  });
}
