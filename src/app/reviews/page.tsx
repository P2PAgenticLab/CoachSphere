"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/auth/client";

type Card = { id: string; prompt: string; lessonId: string; dueOn: string };

export default function ReviewsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [note, setNote] = useState("");

  async function load() {
    const response = await apiFetch("/v1/me/reviews");
    if (response.status === 401) {
      setNote("Sign in to see questions you missed.");
      return;
    }
    const body = (await response.json()) as { cards: Card[] };
    setCards(body.cards);
  }

  useEffect(() => {
    void load();
  }, []);

  async function grade(card: Card, gradeName: "again" | "good") {
    await apiFetch(`/v1/me/reviews/${card.id}`, { method: "POST", body: JSON.stringify({ grade: gradeName }) });
    await load();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-serif text-4xl">Review deck</h1>
      <p className="mt-2 text-sm text-muted">Missed quiz questions come back today, then after a longer gap when you mark them good.</p>
      {note ? <p className="mt-4 text-sm">{note}</p> : null}
      {cards.length === 0 ? <p className="mt-6 text-sm">Nothing is due.</p> : null}
      <ul className="mt-6 space-y-3">
        {cards.map((card) => (
          <li key={card.id} className="rounded-2xl border border-line bg-card p-4">
            <p className="text-sm text-muted">{card.lessonId}</p>
            <p className="mt-1 font-semibold">{card.prompt}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" className="rounded-full border border-line px-3 py-1 text-sm" onClick={() => void grade(card, "again")}>
                Again
              </button>
              <button type="button" className="rounded-full bg-spruce px-3 py-1 text-sm font-semibold text-paper" onClick={() => void grade(card, "good")}>
                Good
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
