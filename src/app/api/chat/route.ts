import {
  createAgentUIStreamResponse,
  createUIMessageStream,
  createUIMessageStreamResponse,
  isStepCount,
  ToolLoopAgent,
  type UIMessage,
} from "ai";
import { z } from "zod";
import { resolveAiConfig } from "@/lib/ai/config";
import { findLesson, listPublishedLessons, loadCatalog } from "@/lib/content/load";
import { buildTutorInstructions } from "@/lib/tutor/instructions";
import { buildMockTutorReply, type MockTurn } from "@/lib/tutor/mock";
import { createTutorTools } from "@/lib/tutor/tools";

export const maxDuration = 60;

const contextSchema = z.object({
  trackId: z.enum(["employee", "client", "student"]),
  displayName: z.string().max(80).optional(),
  subjectId: z.string().optional(),
  lessonId: z.string().optional(),
  completedLessonIds: z.array(z.string()).max(500).optional(),
  plan: z
    .object({
      goalTitle: z.string().max(160),
      currentTitle: z.string().max(160).optional(),
      remainingPublished: z.number().int().nonnegative(),
    })
    .optional(),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "Send a JSON body." }, { status: 400 });
  }

  const record = json && typeof json === "object" ? (json as Record<string, unknown>) : {};
  const parsedContext = contextSchema.safeParse(record.context);
  if (!parsedContext.success) {
    return Response.json({ error: "Choose a learner track before chatting." }, { status: 400 });
  }

  const messages = Array.isArray(record.messages) ? (record.messages as UIMessage[]) : [];
  const catalog = loadCatalog();
  const track = catalog.tracks.find((item) => item.id === parsedContext.data.trackId);
  if (!track) {
    return Response.json({ error: "Unknown learner track." }, { status: 400 });
  }

  const found =
    parsedContext.data.subjectId && parsedContext.data.lessonId
      ? findLesson(catalog, parsedContext.data.subjectId, parsedContext.data.lessonId)
      : null;
  const lesson = found?.status === "published" ? found : null;
  const published = listPublishedLessons(catalog);
  const tutorContext = {
    displayName: parsedContext.data.displayName?.trim() || "there",
    track,
    lesson,
    completedLessonIds: parsedContext.data.completedLessonIds ?? [],
    publishedCount: published.length,
    plan: parsedContext.data.plan,
  };

  const config = resolveAiConfig();
  if (config.mode === "demo") {
    return streamTextReply(
      buildMockTutorReply({
        displayName: tutorContext.displayName,
        track,
        lesson,
        completedCount: tutorContext.completedLessonIds.length,
        publishedCount: published.length,
        history: messages.flatMap(toMockTurn),
        plan: tutorContext.plan,
      }),
    );
  }

  const agent = new ToolLoopAgent({
    model: config.model,
    instructions: buildTutorInstructions(tutorContext),
    tools: createTutorTools(catalog, tutorContext),
    stopWhen: isStepCount(6),
    temperature: 0.4,
  });

  return createAgentUIStreamResponse({
    agent,
    uiMessages: messages,
    abortSignal: request.signal,
  });
}

function streamTextReply(text: string) {
  return createUIMessageStreamResponse({
    stream: createUIMessageStream({
      execute: async ({ writer }) => {
        writer.write({ type: "start" });
        writer.write({ type: "text-start", id: "coach" });
        const chunks = text.match(/\s+|\S+/g) ?? [text];
        for (const chunk of chunks) {
          writer.write({ type: "text-delta", id: "coach", delta: chunk });
        }
        writer.write({ type: "text-end", id: "coach" });
      },
    }),
  });
}

function toMockTurn(message: UIMessage): MockTurn[] {
  const text = (message.parts ?? [])
    .filter((part): part is { type: "text"; text: string } => part.type === "text" && "text" in part)
    .map((part) => part.text)
    .join("");
  if (!text || (message.role !== "user" && message.role !== "assistant")) return [];
  return [{ role: message.role, text }];
}
