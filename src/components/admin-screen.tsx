"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/auth/client";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";

type Usage = {
  email: string;
  day: string;
  tokens: number;
  costUsd: number;
  calls: number;
};

type Row = {
  id: string;
  email: string;
  displayName: string;
  planTitle: string | null;
  percentComplete: number;
  streak: number;
  hoursSpent: number;
  certificate: string | null;
};

type LearnerDashboard = {
  id: string;
  email: string;
  displayName: string;
  planTitle: string | null;
  percentComplete: number;
  streak: number;
  hoursSpent: number;
  weakTopics: string[];
  dueReviews: number;
  certificate: { title: string; score: number; issuedOn: string } | null;
};

export function AdminScreen() {
  const router = useRouter();
  const locale = useLocale();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [usage, setUsage] = useState<Usage[] | null>(null);
  const [error, setError] = useState("");
  const [inviteCsv, setInviteCsv] = useState("email\n");
  const [inviteResult, setInviteResult] = useState("");
  const [detail, setDetail] = useState<LearnerDashboard | null>(null);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [detailError, setDetailError] = useState("");

  async function openProgress(row: Row) {
    setDetail(null);
    setDetailError("");
    setDetailId(row.id);
    const response = await apiFetch(`/v1/admin/learners/${row.id}/dashboard`);
    if (!response.ok) {
      setDetailError("That learner's progress could not be loaded.");
      return;
    }
    setDetail((await response.json()) as LearnerDashboard);
  }

  function closeProgress() {
    setDetail(null);
    setDetailId(null);
    setDetailError("");
  }

  useEffect(() => {
    apiFetch("/v1/admin/learners")
      .then(async (response) => {
        if (response.status === 401) {
          router.push("/login");
          return null;
        }
        if (response.status === 403) throw new Error("This login is not a P2P admin.");
        if (!response.ok) throw new Error("The learner list could not be loaded.");
        return (await response.json()) as { learners: Row[] };
      })
      .then((body) => {
        if (body) setRows(body.learners);
      })
      .then(() => apiFetch("/v1/admin/usage"))
      .then(async (response) => {
        if (!response || !response.ok) return;
        const body = (await response.json()) as { usage: Usage[] };
        setUsage(body.usage);
      })
      .catch((reason: Error) => setError(reason.message));
  }, [router]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="font-serif text-4xl tracking-tight">{translate(locale, "adminLearners")}</h1>
      <p className="mt-2 text-muted">Progress for every account. Admins are the addresses in ADMIN_EMAILS.</p>
      <button
        type="button"
        className="mt-4 rounded-full border border-line px-4 py-2 text-sm font-semibold"
        onClick={async () => {
          const response = await apiFetch("/v1/admin/learners.csv");
          if (!response.ok) {
            setError("The CSV could not be downloaded.");
            return;
          }
          const blob = await response.blob();
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "learners.csv";
          link.click();
          URL.revokeObjectURL(url);
        }}
      >
        Download CSV
      </button>
      <form
        className="mt-6 max-w-xl"
        onSubmit={async (event) => {
          event.preventDefault();
          const response = await apiFetch("/v1/admin/invites.csv", {
            method: "POST",
            headers: { "Content-Type": "text/csv" },
            body: inviteCsv,
          });
          if (!response.ok) {
            setError("Those invites could not be created.");
            setInviteResult("");
            return;
          }
          setError("");
          setInviteResult(await response.text());
        }}
      >
        <label className="block text-sm font-semibold" htmlFor="invite-csv">
          Invite CSV
          <textarea
            id="invite-csv"
            value={inviteCsv}
            onChange={(event) => setInviteCsv(event.target.value)}
            rows={5}
            className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2 font-mono text-sm"
          />
        </label>
        <button type="submit" className="mt-3 rounded-full border border-line px-4 py-2 text-sm font-semibold">
          Create invites
        </button>
        {inviteResult ? <pre className="mt-3 overflow-x-auto text-sm">{inviteResult}</pre> : null}
      </form>
      {error ? <p className="mt-6 text-bad">{error}</p> : null}
      {rows ? (
        <table className="mt-6 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="py-2">Learner</th>
              <th>Plan</th>
              <th>Complete</th>
              <th>Streak</th>
              <th>Hours</th>
              <th>Certificate</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-line">
                <td className="py-2">
                  {row.displayName}
                  <span className="block text-muted">{row.email}</span>
                </td>
                <td>{row.planTitle ?? "—"}</td>
                <td>{Math.round(row.percentComplete * 100)}%</td>
                <td>{row.streak}</td>
                <td>{row.hoursSpent}</td>
                <td>{row.certificate ?? "—"}</td>
                <td>
                  <button
                    type="button"
                    className="rounded-full border border-line px-3 py-1 text-sm font-semibold"
                    onClick={() => openProgress(row)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {detailError ? <p className="mt-6 text-bad">{detailError}</p> : null}
      {detailId && !detail && !detailError ? <p className="mt-6 text-muted">Loading progress…</p> : null}
      {detail ? (
        <section className="mt-8 rounded-xl border border-line p-4" aria-label={`Progress for ${detail.displayName}`}>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl">{detail.displayName}</h2>
            <button
              type="button"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              onClick={closeProgress}
            >
              Close
            </button>
          </div>
          <p className="mt-1 text-muted">{detail.email}</p>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-semibold">Plan</dt>
              <dd className="mt-1">{detail.planTitle ?? "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Complete</dt>
              <dd className="mt-1">{Math.round(detail.percentComplete * 100)}%</dd>
            </div>
            <div>
              <dt className="font-semibold">Streak</dt>
              <dd className="mt-1">{detail.streak}</dd>
            </div>
            <div>
              <dt className="font-semibold">Hours</dt>
              <dd className="mt-1">{detail.hoursSpent}</dd>
            </div>
            <div>
              <dt className="font-semibold">Reviews due</dt>
              <dd className="mt-1">{detail.dueReviews}</dd>
            </div>
            <div>
              <dt className="font-semibold">Certificate</dt>
              <dd className="mt-1">{detail.certificate ? detail.certificate.title : "—"}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm">
            <span className="font-semibold">Weak topics:</span>{" "}
            {detail.weakTopics.length > 0 ? detail.weakTopics.join(", ") : "None yet"}
          </p>
        </section>
      ) : null}
      <h2 className="mt-10 font-serif text-3xl">Tokens and cost</h2>
      <p className="mt-2 text-muted">Live coach calls, per learner per day. Demo mode does not spend tokens.</p>
      {usage ? (
        <table className="mt-4 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="py-2">Learner</th>
              <th>Day</th>
              <th>Tokens</th>
              <th>Cost USD</th>
              <th>Calls</th>
            </tr>
          </thead>
          <tbody>
            {usage.length === 0 ? (
              <tr>
                <td className="py-2 text-muted" colSpan={5}>
                  No live coach calls yet.
                </td>
              </tr>
            ) : (
              usage.map((row) => (
                <tr key={`${row.email}-${row.day}`} className="border-b border-line">
                  <td className="py-2">{row.email}</td>
                  <td>{row.day}</td>
                  <td>{row.tokens}</td>
                  <td>{row.costUsd}</td>
                  <td>{row.calls}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      ) : null}
    </main>
  );
}
