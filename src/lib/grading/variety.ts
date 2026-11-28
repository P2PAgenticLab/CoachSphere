export function orderQuestions<T extends { id: string }>(questions: T[], seed: string): T[] {
  return questions
    .map((question, index) => ({ question, index, rank: hashText(`${seed}:${question.id}`) }))
    .sort((left, right) => left.rank - right.rank || left.index - right.index)
    .map((item) => item.question);
}

export function questionsForDay<T extends { id: string }>(
  questions: T[],
  dayKey: string,
  recentIds: string[],
  count = 10,
): T[] {
  const ordered = orderQuestions(questions, dayKey);
  const recent = new Set(recentIds);
  const fresh = ordered.filter((question) => !recent.has(question.id));
  const repeats = ordered.filter((question) => recent.has(question.id));
  const pool = fresh.length >= Math.min(count, ordered.length) ? fresh : [...fresh, ...repeats];
  return pool.slice(0, count);
}

function hashText(value: string): number {
  let total = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    total ^= value.charCodeAt(index);
    total = Math.imul(total, 16777619);
  }
  return total >>> 0;
}
