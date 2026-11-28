import { connection } from "next/server";
import { publicAiStatus, resolveAiConfig } from "@/lib/ai/config";

export async function GET() {
  await connection();
  return Response.json(publicAiStatus(resolveAiConfig()));
}
