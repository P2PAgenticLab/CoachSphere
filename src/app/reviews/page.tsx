"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/auth/client";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";

type Card = { id: string; prompt: string; lessonId: string; dueOn: string; answer: string; explanation?: string };

export default function ReviewsPage() {
  const locale = useLocale();
  const [cards, setCards] = useState<Card[] | null>(null);
  const [note, setNote] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  if (!started) {
    setStarted(true);
    void load();
  }

  async function load() {
    const response = await apiFetch("/v1/me/reviews");
    if (response.status === 401) {
      setNote(translate(locale, "reviewSignIn"));
      setCards([]);
      return;
    }
    const body = (await response.json()) as { cards: Card[] };
    setCards(body.cards);
    setNote("");
  }

  async function grade(card: Card, gradeName: "again" | "good") {
    const response = await apiFetch(`/v1/me/reviews/${card.id}`, {
      method: "POST",
      body: JSON.stringify({ grade: gradeName }),
    });
    const body = (await response.json()) as { intervalDays?: number };
    await load();
    if (!response.ok || typeof body.intervalDays !== "number") return;
    const days = body.intervalDays;
    const key = days === 1 ? "reviewReturnsOne" : "reviewReturns";
    setNote(translate(locale, key).replace("{days}", String(days)));
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-serif text-4xl">{translate(locale, "reviewDeck")}</h1>
      <p className="mt-2 text-sm text-muted">Missed quiz questions come back today, then after a longer gap when you mark them good.</p>
      <button type="button" className="mt-4 rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper" onClick={() => void load()}>
        {translate(locale, "reviewShow")}
      </button>
      {note ? <p className="mt-4 text-sm">{note}</p> : null}
      {cards && cards.length === 0 ? <p className="mt-6 text-sm">{translate(locale, "reviewEmpty")}</p> : null}
      <ul className="mt-6 space-y-3">
        {(cards ?? []).map((card) => (
          <li key={card.id} className="rounded-2xl border border-line bg-card p-4">
            <p className="text-sm text-muted">{card.lessonId}</p>
            <p className="mt-1 font-semibold">{card.prompt}</p>
            {openId === card.id ? (
              <>
                <p className="mt-3 text-sm">{card.answer || translate(locale, "reviewNoAnswer")}</p>
                {card.explanation ? (
                  <p className="mt-2 text-sm text-muted">
                    <span className="font-semibold">{translate(locale, "reviewWhy")}: </span>
                    {card.explanation}
                  </p>
                ) : null}
                <div className="mt-3 flex gap-2">
                  <button type="button" className="rounded-full border border-line px-3 py-1 text-sm" onClick={() => void grade(card, "again")}>
                    Again
                  </button>
                  <button type="button" className="rounded-full bg-spruce px-3 py-1 text-sm font-semibold text-paper" onClick={() => void grade(card, "good")}>
                    Good
                  </button>
                </div>
              </>
            ) : (
              <button type="button" className="mt-3 rounded-full border border-line px-3 py-1 text-sm" onClick={() => setOpenId(card.id)}>
                {translate(locale, "reviewReveal")}
              </button>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
