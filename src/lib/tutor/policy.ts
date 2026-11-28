export type LearnerIntent = "quiz" | "solution" | "hint" | "progress" | "explain";

export function classifyLearnerIntent(text: string): LearnerIntent {
  const value = text.toLowerCase();

  if (/\b(quiz|test me|question me|check my understanding|another question)\b/.test(value)) {
    return "quiz";
  }
  if (/\b(my progress|how far|where am i|what have i finished)\b/.test(value)) {
    return "progress";
  }
  if (/\b(hint|nudge|clue|i(?:'| a)?m stuck|without the answer)\b/.test(value)) {
    return "hint";
  }
  if (
    /\b(the answer|the solution|full (query|sql|model)|write the (sql|query|model)|just (tell|give|show) me|complete (the )?(model|query|sql))\b/.test(
      value,
    )
  ) {
    return "solution";
  }
  return "explain";
}

export function shouldWithholdSolution(exercise: boolean, intent: LearnerIntent): boolean {
  return exercise && (intent === "solution" || intent === "hint");
}
