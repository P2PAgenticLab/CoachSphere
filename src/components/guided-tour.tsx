"use client";

import { useState } from "react";

const TOUR_KEY = "coachsphere.tour.v1";

const STEPS = [
  {
    title: "Tracks",
    body: "P2P Softtek keeps Pega, Python, Agentic AI, Cloud and DevOps, and dbt as separate tracks. Pick the one your plan should follow.",
  },
  {
    title: "A lesson",
    body: "Each lesson is the reading and a quiz. Missed questions come back in the review deck.",
  },
  {
    title: "A plan",
    body: "The plan turns the track into study days you can download as a calendar.",
  },
  {
    title: "A certificate",
    body: "A certificate follows an 80 percent final. A passing capstone is averaged into the track score.",
  },
];

export function tourPending(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(TOUR_KEY) !== "done";
}

export function GuidedTour() {
  const [open, setOpen] = useState(tourPending);
  const [step, setStep] = useState(0);
  if (!open) return null;
  const current = STEPS[step];

  function finish() {
    window.localStorage.setItem(TOUR_KEY, "done");
    setOpen(false);
  }

  return (
    <aside className="mb-6 rounded-2xl border border-line bg-card p-5" aria-label="Guided tour">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Guided tour · {step + 1} of {STEPS.length}</p>
      <h2 className="mt-2 font-serif text-2xl">{current.title}</h2>
      <p className="mt-2 text-sm leading-6">{current.body}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {step < STEPS.length - 1 ? (
          <button type="button" className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper" onClick={() => setStep(step + 1)}>
            Next
          </button>
        ) : (
          <button type="button" className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper" onClick={finish}>
            Finish tour
          </button>
        )}
        <button type="button" className="rounded-full border border-line px-4 py-2 text-sm font-semibold" onClick={finish}>
          Skip tour
        </button>
      </div>
    </aside>
  );
}
