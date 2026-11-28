import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PersonalPlan } from "./personal";
import { linkedInShareUrl, planPdf, planSummary } from "./share";

function plan(): PersonalPlan {
  return {
    trackId: "employee",
    weeks: 4,
    targetRole: "Pega Business Architect",
    hoursPerWeek: 5,
    deadline: "none",
    style: "mix",
    gaps: [{ skill: "Pega", current: "beginner", target: "intermediate" }],
    reviews: [],
    createdAt: "2026-11-28T00:00:00.000Z",
    sprints: [
      {
        week: 1,
        goal: "Shape a case",
        project: "A one-page life cycle",
        checkpoint: { title: "Friday", prompt: "Name the stages." },
        tasks: [],
      },
    ],
  };
}

describe("plan share", () => {
  it("builds a LinkedIn share URL with the plan summary and does not call the LinkedIn API", () => {
    const summary = planSummary(plan());
    const url = new URL(linkedInShareUrl(summary));
    assert.equal(url.hostname, "www.linkedin.com");
    assert.equal(url.pathname, "/feed/");
    assert.equal(url.searchParams.get("shareActive"), "true");
    assert.match(url.searchParams.get("text") ?? "", /Pega Business Architect/);
    assert.match(url.searchParams.get("text") ?? "", /Shape a case/);
    assert.equal(url.hostname.includes("api.linkedin.com"), false);
  });

  it("exports a printable PDF of the plan", () => {
    const bytes = planPdf(plan());
    const text = new TextDecoder().decode(bytes);
    assert.match(text, /^%PDF-1\.4/);
    assert.match(text, /Pega Business Architect/);
    assert.match(text, /Sprint 1: Shape a case/);
    assert.match(text, /%%EOF/);
  });
});
