import { getLesson } from "@/lib/content/cached";
import { CATALOG_CACHE_CONTROL } from "@/lib/content/http-cache";
import { toPublicLesson } from "@/lib/content/public";

export async function GET(
  _request: Request,
  context: { params: Promise<{ subjectId: string; lessonId: string }> },
) {
  const { subjectId, lessonId } = await context.params;
  const lesson = await getLesson(subjectId, lessonId);
  if (!lesson) {
    return Response.json({ error: "Lesson not found" }, { status: 404 });
  }
  return Response.json(toPublicLesson(lesson), {
    headers: { "Cache-Control": CATALOG_CACHE_CONTROL },
  });
}
