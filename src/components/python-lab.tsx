"use client";

import { useState } from "react";
import type { CodingLab } from "@/lib/content/types";
import { apiFetch, readToken } from "@/lib/auth/client";
import { buildLabScript, scoreLab, type LabRun } from "@/lib/labs/script";

type PyodideRuntime = {
  runPython: (code: string) => { toJs: (options?: { dict_converter?: (map: Map<string, unknown>) => unknown }) => LabRun[] };
};

declare global {
  interface Window {
    loadPyodide?: (options: { indexURL: string }) => Promise<PyodideRuntime>;
  }
}

const INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

async function loadRuntime(): Promise<PyodideRuntime> {
  if (!window.loadPyodide) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${INDEX_URL}pyodide.js`;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Pyodide did not load"));
      document.head.appendChild(script);
    });
  }
  if (!window.loadPyodide) throw new Error("Pyodide did not load");
  return window.loadPyodide({ indexURL: INDEX_URL });
}

export function PythonLab({
  subjectId,
  lessonId,
  labs,
}: {
  subjectId: string;
  lessonId: string;
  labs: CodingLab[];
}) {
  const [code, setCode] = useState<Record<string, string>>(() =>
    Object.fromEntries(labs.map((lab) => [lab.id, lab.starter])),
  );
  const [results, setResults] = useState<Record<string, LabRun[]>>({});
  const [note, setNote] = useState("");
  const [running, setRunning] = useState(false);

  async function run(lab: CodingLab) {
    setRunning(true);
    setNote("");
    try {
      const runtime = await loadRuntime();
      const value = runtime.runPython(buildLabScript(code[lab.id] ?? lab.starter, lab.tests));
      const graded = value.toJs({ dict_converter: Object.fromEntries }) as LabRun[];
      setResults((current) => ({ ...current, [lab.id]: graded }));
      const score = scoreLab(graded, lab.tests);
      if (readToken()) {
        const saved = await apiFetch("/v1/me/labs", {
          method: "POST",
          body: JSON.stringify({
            subject_id: subjectId,
            lesson_id: lessonId,
            lab_id: lab.id,
            passed: score.passed,
            total: score.total,
          }),
        });
        setNote(saved.ok ? "Saved on your dashboard." : "The run finished. The dashboard did not save it.");
      } else {
        setNote("Sign in to save this on your dashboard.");
      }
    } catch (error) {
      setNote(error instanceof Error ? error.message : "The browser runtime did not finish.");
    } finally {
      setRunning(false);
    }
  }

  return (
    <section className="mt-6 rounded-2xl border border-line bg-paper px-4 py-4" aria-label="Browser lab">
      <h2 className="font-serif text-2xl">Browser lab</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Hidden tests run in this browser with Pyodide. The server does not execute this code.
      </p>
      <div className="mt-4 space-y-5">
        {labs.map((lab) => {
          const graded = results[lab.id] ?? [];
          const score = graded.length ? scoreLab(graded, lab.tests) : null;
          return (
            <article key={lab.id} className="rounded-xl border border-line bg-card p-3">
              <h3 className="font-semibold">{lab.title}</h3>
              <p className="mt-1 text-sm leading-6">{lab.prompt}</p>
              <label className="mt-3 block text-sm font-semibold" htmlFor={`lab-${lab.id}`}>
                {lab.title} code
              </label>
              <textarea
                id={`lab-${lab.id}`}
                className="mt-1 min-h-28 w-full rounded-xl border border-line bg-paper p-3 font-mono text-sm"
                value={code[lab.id] ?? lab.starter}
                onChange={(event) => setCode((current) => ({ ...current, [lab.id]: event.target.value }))}
                spellCheck={false}
              />
              <button
                type="button"
                className="mt-3 rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper disabled:opacity-60"
                disabled={running}
                onClick={() => void run(lab)}
              >
                Run hidden tests
              </button>
              {score ? (
                <p className="mt-3 text-sm">
                  {score.passed} of {score.total} held.
                </p>
              ) : null}
              {graded.length ? (
                <ul className="mt-2 space-y-1 text-sm">
                  {lab.tests.map((test) => {
                    const result = graded.find((item) => item.id === test.id);
                    const held = result?.ok === true;
                    return (
                      <li key={test.id}>
                        {test.name}: {held ? "Pass" : "Fail"}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </article>
          );
        })}
      </div>
      {note ? <p className="mt-3 text-sm">{note}</p> : null}
    </section>
  );
}
