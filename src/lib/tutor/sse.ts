export type SseEvent = {
  event: string;
  data: Record<string, unknown>;
};

export function consumeSse(buffer: string): { events: SseEvent[]; rest: string } {
  const parts = buffer.split("\n\n");
  const rest = parts.pop() ?? "";
  const events: SseEvent[] = [];
  for (const part of parts) {
    const event = parseBlock(part);
    if (event) events.push(event);
  }
  return { events, rest };
}

function parseBlock(block: string): SseEvent | null {
  let event = "message";
  let data = "";
  for (const line of block.split("\n")) {
    if (line.startsWith("event: ")) event = line.slice("event: ".length).trim();
    if (line.startsWith("data: ")) data += line.slice("data: ".length);
  }
  if (!data) return null;
  const parsed = JSON.parse(data) as unknown;
  if (!parsed || typeof parsed !== "object") return null;
  return { event, data: parsed as Record<string, unknown> };
}
