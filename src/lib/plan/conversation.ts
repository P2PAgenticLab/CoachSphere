export type Level = "beginner" | "intermediate" | "senior";

export type Technology = {
  name: string;
  years: number;
  level?: Level;
};

export type Conversation = {
  phase: "role" | "technologies" | "level" | "done";
  role: string;
  technologies: Technology[];
  pending: string[];
};

const LEVELS: Level[] = ["beginner", "intermediate", "senior"];

export function startConversation(): { conversation: Conversation; prompt: string } {
  const conversation: Conversation = { phase: "role", role: "", technologies: [], pending: [] };
  return { conversation, prompt: promptFor(conversation) };
}

export function answerConversation(
  conversation: Conversation,
  text: string,
): { conversation: Conversation; prompt: string; done: boolean } {
  const reply = text.trim();
  const next: Conversation = {
    ...conversation,
    technologies: conversation.technologies.map((item) => ({ ...item })),
    pending: [...conversation.pending],
  };

  if (next.phase === "role") {
    next.role = reply;
    next.phase = "technologies";
  } else if (next.phase === "technologies") {
    next.technologies = parseTechnologies(reply);
    next.pending = next.technologies.map((item) => item.name);
    next.phase = next.pending.length ? "level" : "technologies";
  } else if (next.phase === "level") {
    const name = next.pending.shift();
    const level = parseLevel(reply);
    if (name && level) {
      const tech = next.technologies.find((item) => item.name === name);
      if (tech) tech.level = level;
    } else if (name) {
      next.pending.unshift(name);
    }
    next.phase = next.pending.length ? "level" : "done";
  }

  return { conversation: next, prompt: next.phase === "done" ? "" : promptFor(next), done: next.phase === "done" };
}

export function promptFor(conversation: Conversation): string {
  if (conversation.phase === "role") return "What target role should this plan aim at?";
  if (conversation.phase === "technologies") {
    return "Which technologies do you use, and for how many years? Separate them with commas, for example Python 2, SQL 3.";
  }
  if (conversation.phase === "level") {
    return `What is your level in ${conversation.pending[0]}: beginner, intermediate, or senior?`;
  }
  return "";
}

export function parseTechnologies(text: string): Technology[] {
  return text
    .split(/[\n,;]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const yearsMatch = part.match(/(\d+)\s*(?:years?)?/i);
      const years = yearsMatch ? Number(yearsMatch[1]) : 0;
      const name = part
        .replace(/(\d+)\s*(?:years?)?/i, "")
        .replace(/\bfor\b/i, "")
        .replace(/[()]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      return { name, years };
    })
    .filter((item) => item.name.length > 0);
}

export function parseLevel(text: string): Level | null {
  const value = text.trim().toLowerCase();
  return LEVELS.find((level) => value.includes(level)) ?? null;
}

export function planGoal(conversation: Conversation): string {
  const technologies = conversation.technologies
    .map((item) => `${item.name} for ${item.years} ${item.years === 1 ? "year" : "years"} at ${item.level ?? "beginner"} level`)
    .join("; ");
  return `Target role: ${conversation.role}. Technologies: ${technologies}.`;
}

export function walkConversation(answers: string[]): { prompts: string[]; goal: string } {
  const started = startConversation();
  const prompts = [started.prompt];
  let current = started.conversation;
  for (const answer of answers) {
    const next = answerConversation(current, answer);
    current = next.conversation;
    if (!next.done) prompts.push(next.prompt);
    if (next.done) break;
  }
  return { prompts, goal: planGoal(current) };
}
