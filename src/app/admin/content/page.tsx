"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/auth/client";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";

type Preview = {
  ok: boolean;
  errors: string[];
  preview: { id: string; title: string; questionCount: number; prompts: string[] } | null;
};

export default function ContentAuthorPage() {
  const locale = useLocale();
  const [format, setFormat] = useState<"yaml" | "csv">("yaml");
  const [documentText, setDocumentText] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [lessonId, setLessonId] = useState("");
  const [result, setResult] = useState<Preview | null>(null);
  const [message, setMessage] = useState("");
  const [drafts, setDrafts] = useState<{ id: string; lessonId: string; title: string; status: string }[]>([]);
  const [reviewed, setReviewed] = useState<{ id: string; lessonId: string; title: string; status: string }[]>([]);

  async function submit(path: string) {
    setMessage("");
    const response = await apiFetch(path, {
      method: "POST",
      body: JSON.stringify({
        format,
        document: documentText,
        lesson_id: lessonId || undefined,
        title: title || undefined,
        summary: summary || undefined,
        body: body || undefined,
      }),
    });
    if (path.endsWith("/import")) {
      setMessage(response.ok ? "Saved as a draft for review." : "Import was rejected.");
      if (response.ok) await loadQueue();
      return;
    }
    setResult((await response.json()) as Preview);
  }

  async function loadQueue() {
    const draftResponse = await apiFetch("/v1/admin/content/queue?status=draft");
    const reviewedResponse = await apiFetch("/v1/admin/content/queue?status=reviewed");
    if (draftResponse.ok) {
      const body = (await draftResponse.json()) as { lessons: { id: string; lessonId: string; title: string; status: string }[] };
      setDrafts(body.lessons);
    }
    if (reviewedResponse.ok) {
      const body = (await reviewedResponse.json()) as { lessons: { id: string; lessonId: string; title: string; status: string }[] };
      setReviewed(body.lessons);
    }
  }

  async function advance(id: string, status: "reviewed" | "published") {
    const response = await apiFetch(`/v1/admin/content/${id}/review`, {
      method: "POST",
      body: JSON.stringify({ status }),
    });
    setMessage(response.ok ? `Marked ${status}.` : "That review step was rejected.");
    await loadQueue();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-serif text-4xl">{translate(locale, "adminImport")}</h1>
      <p className="mt-2 text-sm text-muted">
        YAML or CSV is checked before it is saved. A saved lesson stays in your organization.
      </p>
      <label className="mt-6 block text-sm font-semibold" htmlFor="import-format">
        Format
      </label>
      <select
        id="import-format"
        className="mt-1 rounded-xl border border-line bg-card px-3 py-2"
        value={format}
        onChange={(event) => setFormat(event.target.value as "yaml" | "csv")}
      >
        <option value="yaml">YAML</option>
        <option value="csv">CSV</option>
      </select>
      {format === "csv" ? (
        <div className="mt-4 grid gap-3">
          <input className="rounded-xl border border-line px-3 py-2" placeholder="Lesson id" value={lessonId} onChange={(event) => setLessonId(event.target.value)} aria-label="Lesson id" />
          <input className="rounded-xl border border-line px-3 py-2" placeholder="Title" value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Title" />
          <input className="rounded-xl border border-line px-3 py-2" placeholder="Summary" value={summary} onChange={(event) => setSummary(event.target.value)} aria-label="Summary" />
          <textarea className="min-h-24 rounded-xl border border-line px-3 py-2" placeholder="Lesson body" value={body} onChange={(event) => setBody(event.target.value)} aria-label="Lesson body" />
        </div>
      ) : null}
      <label className="mt-4 block text-sm font-semibold" htmlFor="import-document">
        Document
      </label>
      <textarea
        id="import-document"
        className="mt-1 min-h-64 w-full rounded-xl border border-line bg-card p-3 font-mono text-sm"
        value={documentText}
        onChange={(event) => setDocumentText(event.target.value)}
      />
      <div className="mt-4 flex gap-3">
        <button type="button" className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper" onClick={() => void submit("/v1/admin/content/preview")}>
          Preview
        </button>
        <button type="button" className="rounded-full border border-line px-4 py-2 text-sm font-semibold" onClick={() => void submit("/v1/admin/content/import")}>
          Import
        </button>
      </div>
      {result ? (
        <section className="mt-6 rounded-2xl border border-line bg-card p-4 text-sm">
          <h2 className="font-serif text-2xl">{result.ok ? "Preview" : "Fix these"}</h2>
          {result.errors.length ? (
            <ul className="mt-2 list-disc pl-5">
              {result.errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          ) : null}
          {result.preview ? (
            <div className="mt-3">
              <p className="font-semibold">
                {result.preview.title} · {result.preview.questionCount} questions
              </p>
              <ol className="mt-2 list-decimal pl-5">
                {result.preview.prompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ol>
            </div>
          ) : null}
        </section>
      ) : null}
      {message ? <p className="mt-4 text-sm">{message}</p> : null}
      <section className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl">{translate(locale, "adminQueue")}</h2>
          <button type="button" className="text-sm font-semibold text-copper-deep" onClick={() => void loadQueue()}>
            Refresh drafts
          </button>
        </div>
        {drafts.length === 0 ? <p className="mt-2 text-sm text-muted">No drafts loaded. Refresh to see imported lessons.</p> : null}
        <ul className="mt-3 space-y-3">
          {drafts.map((row) => (
            <li key={row.id} className="rounded-2xl border border-line bg-card p-4 text-sm">
              <p className="font-semibold">
                {row.title} · {row.status}
              </p>
              <div className="mt-2 flex gap-2">
                <button type="button" className="rounded-full border border-line px-3 py-1" onClick={() => void advance(row.id, "reviewed")}>
                  Mark reviewed
                </button>
                <button type="button" className="rounded-full border border-line px-3 py-1" onClick={() => void advance(row.id, "published")}>
                  Publish
                </button>
              </div>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 font-semibold">Reviewed</h3>
        <ul className="mt-3 space-y-3">
          {reviewed.map((row) => (
            <li key={row.id} className="rounded-2xl border border-line bg-card p-4 text-sm">
              <p className="font-semibold">
                {row.title} · {row.status}
              </p>
              <button type="button" className="mt-2 rounded-full border border-line px-3 py-1" onClick={() => void advance(row.id, "published")}>
                Publish
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
