"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { apiFetch } from "@/lib/auth/client";

type Gap = {
  skillId: string;
  title: string;
  targetLevel: string;
  inferredLevel: string | null;
  levelsShort: number;
};

type GapReport = {
  mode: string;
  roleId: string;
  roleTitle: string;
  gaps: Gap[];
  intake: { text: string; roleTitle: string; inferences: { skillId: string; level: string }[] };
};

const INTAKE_KEY = "coachsphere.intake.v1";

export default function GapsPage() {
  const [roles, setRoles] = useState<{ id: string; title: string }[]>([]);
  const [roleId, setRoleId] = useState("data-engineer");
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [pdf, setPdf] = useState("");
  const [report, setReport] = useState<GapReport | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/v1/gaps/roles")
      .then((response) => response.json())
      .then((body: { roles: { id: string; title: string }[] }) => setRoles(body.roles))
      .catch(() => setError("The role list could not be loaded."));
  }, []);

  async function onFile(file: File | undefined) {
    if (!file) return;
    const data = await file.arrayBuffer();
    const bytes = new Uint8Array(data);
    let binary = "";
    bytes.forEach((value) => {
      binary += String.fromCharCode(value);
    });
    setPdf(btoa(binary));
  }

  async function analyze(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await apiFetch("/v1/gaps", {
      method: "POST",
      body: JSON.stringify({ role_id: roleId, resume_text: resume, job_text: job, pdf_base64: pdf }),
    });
    if (!response.ok) {
      setError("The gap check needs a resume, a job description, or a PDF, and a known role.");
      return;
    }
    setReport((await response.json()) as GapReport);
  }

  function useInPlan() {
    if (!report) return;
    window.localStorage.setItem(INTAKE_KEY, JSON.stringify({ ...report.intake, roleId: report.roleId }));
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-serif text-4xl">Resume and job gaps</h1>
      <p className="mt-2 text-sm leading-6 text-muted">
        Skills come from a keyword check. A configured model can add to that list. With no key, this stays in demo mode.
      </p>
      <form className="mt-6 space-y-4" onSubmit={(event) => void analyze(event)}>
        <label className="block text-sm font-semibold" htmlFor="gap-role">
          Target role
          <select
            id="gap-role"
            className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2"
            value={roleId}
            onChange={(event) => setRoleId(event.target.value)}
          >
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.title}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold" htmlFor="gap-resume">
          Resume
          <textarea
            id="gap-resume"
            className="mt-1 min-h-32 w-full rounded-xl border border-line bg-card p-3"
            value={resume}
            onChange={(event) => setResume(event.target.value)}
          />
        </label>
        <label className="block text-sm font-semibold" htmlFor="gap-job">
          Job description
          <textarea
            id="gap-job"
            className="mt-1 min-h-24 w-full rounded-xl border border-line bg-card p-3"
            value={job}
            onChange={(event) => setJob(event.target.value)}
          />
        </label>
        <label className="block text-sm font-semibold" htmlFor="gap-pdf">
          Resume PDF
          <input
            id="gap-pdf"
            className="mt-1 block w-full text-sm"
            type="file"
            accept="application/pdf"
            onChange={(event) => void onFile(event.target.files?.[0])}
          />
        </label>
        <button type="submit" className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper">
          Analyze
        </button>
      </form>
      {error ? <p className="mt-4 text-sm text-bad">{error}</p> : null}
      {report ? (
        <section className="mt-6 rounded-2xl border border-line bg-card p-4">
          <h2 className="font-serif text-2xl">
            {report.roleTitle} · {report.mode === "live" ? "Model" : "Demo"}
          </h2>
          {report.gaps.length === 0 ? (
            <p className="mt-2 text-sm">No gaps against this role.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {report.gaps.map((gap) => (
                <li key={gap.skillId}>
                  {gap.title}: {gap.inferredLevel ?? "not mentioned"} toward {gap.targetLevel}
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/plan"
            className="mt-4 inline-block rounded-full border border-line px-4 py-2 text-sm font-semibold"
            onClick={useInPlan}
          >
            Use these gaps in the plan
          </Link>
        </section>
      ) : null}
    </main>
  );
}
