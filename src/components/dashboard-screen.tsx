"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch, clearToken } from "@/lib/auth/client";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";
import { linkedInAddCertificationUrl } from "@/lib/certificates/linkedin";

type Dashboard = {
  learner: string;
  planTitle: string | null;
  today: { title: string; topic: string; date: string } | null;
  trend: { date: string; score: number; topic: string; dayLabel: string }[];
  streak: number;
  percentComplete: number;
  strongTopics: string[];
  weakTopics: string[];
  hoursSpent: number;
  dueReviews?: number;
  upcoming: { title: string; topic: string; date: string }[];
  checkpoints: { title: string; completed: boolean }[];
  finalStatus: { title: string; completed: boolean } | null;
  certificate: { id: string; title: string; score: number; issuedOn: string } | null;
  mentorFeedback?: { target: string; targetId: string; situation: string; task: string; action: string; result: string; comment: string }[];
  labs?: { lessonId: string; labId: string; passed: number; total: number; score: number }[];
};

export function DashboardScreen() {
  const router = useRouter();
  const locale = useLocale();
  const [board, setBoard] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");
  const [track, setTrack] = useState("pega-bsa");
  const [month2Role, setMonth2Role] = useState("pega-bsa");
  const [month2Note, setMonth2Note] = useState("");

  useEffect(() => {
    apiFetch("/v1/me/dashboard")
      .then(async (response) => {
        if (response.status === 401) {
          router.push("/login");
          return null;
        }
        if (!response.ok) throw new Error("The dashboard could not be loaded.");
        return (await response.json()) as Dashboard;
      })
      .then((body) => {
        if (body) setBoard(body);
      })
      .catch((reason: Error) => setError(reason.message));
  }, [router]);

  async function downloadCalendar() {
    const response = await apiFetch("/v1/me/plan.ics");
    if (!response.ok) {
      setError("The calendar could not be downloaded.");
      return;
    }
    const blob = new Blob([await response.text()], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "coachsphere.ics";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function downloadExport() {
    const response = await apiFetch("/v1/me/export");
    if (!response.ok) {
      setError("The export could not be downloaded.");
      return;
    }
    const payload = await response.json();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "coachsphere-export.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function removeAccount() {
    if (!window.confirm("Delete this account and its learning data?")) return;
    const response = await apiFetch("/v1/me", { method: "DELETE" });
    if (!response.ok && response.status !== 204) {
      setError("The account could not be deleted.");
      return;
    }
    clearToken();
    router.push("/");
  }

  if (error) return <p className="px-6 py-16 text-bad">{error}</p>;
  if (!board) return <p className="px-6 py-16 text-muted">Opening your dashboard…</p>;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 lg:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Daily progress</p>
          <h1 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">{board.learner}</h1>
          <p className="mt-2 text-muted">{board.planTitle ?? "No active plan yet. Build one from Plan."}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <button
            type="button"
            className="text-sm font-semibold text-copper-deep"
            onClick={() => void downloadExport()}
          >
            Download my data
          </button>
          <button type="button" className="text-sm font-semibold text-copper-deep" onClick={() => void downloadCalendar()}>
            Calendar
          </button>
          <button
            type="button"
            className="text-sm font-semibold text-bad"
            onClick={() => void removeAccount()}
          >
            Delete account
          </button>
          <button
            type="button"
            className="text-sm font-semibold text-copper-deep"
            onClick={() => {
              clearToken();
              router.push("/login");
            }}
          >
            Sign out
          </button>
        </div>
      </div>
      <Leaderboard />
      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Plan complete" value={`${Math.round(board.percentComplete * 100)}%`} />
        <Stat label="Streak" value={`${board.streak} day${board.streak === 1 ? "" : "s"}`} />
        <Stat label="Hours" value={String(board.hoursSpent)} />
        <Stat
          label="Today"
          value={board.today?.title ?? "Nothing scheduled"}
          href={board.today ? "/plan" : undefined}
        />
      </section>
      <p className="mt-4 text-sm">
        <Link href="/reviews" className="font-semibold text-copper-deep">
          {(board.dueReviews ?? 0) === 1
            ? translate(locale, "dashboardDueOne")
            : translate(locale, "dashboardDue").replace("{count}", String(board.dueReviews ?? 0))}
        </Link>
      </p>
      <section className="mt-8 rounded-2xl border border-line bg-card p-5">
        <h2 className="font-serif text-2xl">Python labs</h2>
        {(board.labs ?? []).length === 0 ? (
          <p className="mt-2 text-sm text-muted">No browser lab scores yet.</p>
        ) : (
          <ul className="mt-3 space-y-1 text-sm">
            {(board.labs ?? []).map((lab) => (
              <li key={`${lab.lessonId}-${lab.labId}`}>
                {lab.lessonId} · {lab.labId}: {lab.passed} of {lab.total}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="mt-8 rounded-2xl border border-line bg-card p-5">
        <h2 className="font-serif text-2xl">Quiz trend</h2>
        {board.trend.length === 0 ? (
          <p className="mt-2 text-sm text-muted">No 10-question scores yet.</p>
        ) : (
          <ol className="mt-4 space-y-2">
            {board.trend.map((point) => (
              <li key={`${point.date}-${point.dayLabel}`} className="grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-sm">
                <span>{point.date}</span>
                <span className="h-2 overflow-hidden rounded-full bg-paper-deep">
                  <span className="block h-full bg-spruce" style={{ width: `${Math.round(point.score * 100)}%` }} />
                </span>
                <span>{Math.round(point.score * 100)}%</span>
              </li>
            ))}
          </ol>
        )}
      </section>
      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-line bg-card p-5">
          <h2 className="font-serif text-2xl">Topics</h2>
          <p className="mt-2 text-sm">Strong: {board.strongTopics.join(", ") || "None yet"}</p>
          <p className="mt-1 text-sm">Weak: {board.weakTopics.join(", ") || "None yet"}</p>
        </article>
        <article className="rounded-2xl border border-line bg-card p-5">
          <h2 className="font-serif text-2xl">Coming up</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {board.upcoming.length === 0 ? <li>The scheduled days are done.</li> : null}
            {board.upcoming.map((day) => (
              <li key={day.date}>
                {day.date}: {day.title}
              </li>
            ))}
          </ul>
        </article>
      </section>
      <section className="mt-6 rounded-2xl border border-line bg-card p-5 text-sm">
        <h2 className="font-serif text-2xl">Checks</h2>
        <p className="mt-2">
          Checkpoints:{" "}
          {board.checkpoints.length === 0
            ? "None on this plan"
            : board.checkpoints.map((item) => `${item.title} (${item.completed ? "done" : "open"})`).join(", ")}
        </p>
        <p className="mt-1">
          Final: {board.finalStatus ? `${board.finalStatus.title} (${board.finalStatus.completed ? "done" : "open"})` : "Not scheduled"}
        </p>
        <p className="mt-1">
          {translate(locale, "dashboardCertificate")}:{" "}
          {board.certificate ? (
            <>
              {board.certificate.title} · {Math.round(board.certificate.score * 100)}% · {board.certificate.issuedOn}{" "}
              <Link href={`/verify/${board.certificate.id}`} className="font-semibold text-copper-deep">
                Verify
              </Link>{" "}
              <AddToLinkedIn
                name={board.certificate.title}
                issuedOn={board.certificate.issuedOn}
                certId={board.certificate.id}
              />
            </>
          ) : (
            "Not issued. A final score of at least 80% issues one."
          )}
        </p>
        <label className="mt-3 block text-sm font-semibold" htmlFor="certificate-track">
          {translate(locale, "dashboardTrack")}
          <select
            id="certificate-track"
            aria-label={translate(locale, "dashboardTrack")}
            value={track}
            onChange={(event) => setTrack(event.target.value)}
            className="mt-1 block rounded-xl border border-line bg-paper px-3 py-2"
          >
            <option value="python">Python</option>
            <option value="python-advanced">Python advanced</option>
            <option value="pega-bsa">Pega BSA</option>
            <option value="pega-bsa-advanced">Pega BSA advanced</option>
            <option value="pega-csa">Pega CSA</option>
            <option value="pega-csa-advanced">Pega CSA advanced</option>
            <option value="agentic-ai">Agentic AI</option>
            <option value="agentic-ai-advanced">Agentic AI advanced</option>
            <option value="cloud-devops">Cloud and DevOps</option>
            <option value="cloud-devops-advanced">Cloud and DevOps advanced</option>
            <option value="dbt">dbt</option>
            <option value="dbt-advanced">dbt advanced</option>
          </select>
        </label>
        <button
          type="button"
          className="mt-3 rounded-full border border-line px-4 py-2 text-sm font-semibold"
          onClick={async () => {
            const response = await apiFetch("/v1/me/certificates", {
              method: "POST",
              body: JSON.stringify({ track }),
            });
            const body = (await response.json()) as { id?: string; detail?: string };
            if (!response.ok || !body.id) {
              setError(typeof body.detail === "string" ? body.detail : "A certificate needs a final score of at least 80%.");
              return;
            }
            router.push(`/verify/${body.id}`);
          }}
        >
          {translate(locale, "dashboardIssue")}
        </button>
        <label className="mt-4 block text-sm font-semibold" htmlFor="month2-role">
          {translate(locale, "dashboardMonth2Role")}
          <select
            id="month2-role"
            aria-label={translate(locale, "dashboardMonth2Role")}
            value={month2Role}
            onChange={(event) => setMonth2Role(event.target.value)}
            className="mt-1 block rounded-xl border border-line bg-paper px-3 py-2"
          >
            <option value="pega-bsa">Pega BSA</option>
            <option value="pega-csa">Pega CSA</option>
            <option value="python-developer">Python developer</option>
            <option value="backend-api-engineer">Python backend</option>
            <option value="ai-engineer">AI engineer</option>
            <option value="pega-cssa">Pega CSSA</option>
            <option value="pega-lsa">Pega LSA</option>
            <option value="cloud-devops-engineer">Cloud/DevOps</option>
            <option value="data-engineer">Analytics engineer</option>
          </select>
        </label>
        <button
          type="button"
          className="mt-3 rounded-full border border-line px-4 py-2 text-sm font-semibold"
          onClick={async () => {
            setMonth2Note("");
            const response = await apiFetch("/v1/me/plan/month2", {
              method: "POST",
              body: JSON.stringify({ role: month2Role }),
            });
            const payload = (await response.json()) as { title?: string; detail?: string };
            if (!response.ok) {
              setMonth2Note(typeof payload.detail === "string" ? payload.detail : "Month 2 is not open yet.");
              return;
            }
            setMonth2Note(payload.title ?? "Month 2 plan saved.");
            const refreshed = await apiFetch("/v1/me/dashboard");
            if (refreshed.ok) setBoard((await refreshed.json()) as Dashboard);
          }}
        >
          {translate(locale, "dashboardMonth2")}
        </button>
        {month2Note ? <p className="mt-2">{month2Note}</p> : null}
        {(board.mentorFeedback ?? []).length ? (
          <div className="mt-4">
            <h3 className="font-semibold">Mentor feedback</h3>
            <ul className="mt-2 space-y-2">
              {(board.mentorFeedback ?? []).map((item) => (
                <li key={`${item.target}-${item.targetId}`} className="rounded-xl border border-line px-3 py-2">
                  <p className="font-semibold">
                    {item.target} · {item.comment}
                  </p>
                  <p>Situation: {item.situation}</p>
                  <p>Task: {item.task}</p>
                  <p>Action: {item.action}</p>
                  <p>Result: {item.result}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <Link href="/plan" className="mt-3 inline-block font-semibold text-copper-deep">
          Open the plan builder
        </Link>
      </section>
    </main>
  );
}

function Leaderboard() {
  const [entries, setEntries] = useState<{ displayName: string; streak: number; percentComplete: number }[] | null>(null);
  const [note, setNote] = useState("");

  async function optIn(opt_in: boolean) {
    const saved = await apiFetch("/v1/me/leaderboard", { method: "PUT", body: JSON.stringify({ opt_in }) });
    if (!saved.ok) {
      setNote("Sign in before joining the leaderboard.");
      return;
    }
    const listed = await apiFetch("/v1/me/leaderboard");
    if (!listed.ok) {
      setNote("This account is not in a cohort yet.");
      return;
    }
    const body = (await listed.json()) as { entries: { displayName: string; streak: number; percentComplete: number }[] };
    setEntries(body.entries);
    setNote(opt_in ? "You are visible to your cohort." : "You are hidden from the leaderboard.");
  }

  return (
    <section className="mt-6 rounded-2xl border border-line bg-card p-5">
      <h2 className="font-serif text-2xl">Cohort leaderboard</h2>
      <p className="mt-2 text-sm text-muted">Only people who opt in appear. The list stays inside your organization and cohort.</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper" onClick={() => void optIn(true)}>
          Show me
        </button>
        <button type="button" className="rounded-full border border-line px-4 py-2 text-sm font-semibold" onClick={() => void optIn(false)}>
          Hide me
        </button>
      </div>
      {note ? <p className="mt-3 text-sm">{note}</p> : null}
      {entries ? (
        <ol className="mt-3 space-y-1 text-sm">
          {entries.length === 0 ? <li>Nobody in this cohort has opted in.</li> : null}
          {entries.map((entry) => (
            <li key={entry.displayName}>
              {entry.displayName}: {entry.streak} day streak, {Math.round(entry.percentComplete * 100)}% complete
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}

function AddToLinkedIn({ name, issuedOn, certId }: { name: string; issuedOn: string; certId: string }) {
  return (
    <button
      type="button"
      className="font-semibold text-copper-deep"
      onClick={() => {
        const href = linkedInAddCertificationUrl({
          name,
          organizationName: "P2P Softtek LLC",
          issuedOn,
          certUrl: `${window.location.origin}/verify/${certId}`,
          certId,
        });
        window.open(href, "_blank", "noopener,noreferrer");
      }}
    >
      Add to LinkedIn
    </button>
  );
}

function Stat({ label, value, href }: { label: string; value: string; href?: string }) {
  const valueClass = "mt-2 block font-serif text-2xl";
  return (
    <article className="rounded-2xl border border-line bg-card p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
      {href ? (
        <Link href={href} className={`${valueClass} text-copper-deep`}>
          {value}
        </Link>
      ) : (
        <p className={valueClass}>{value}</p>
      )}
    </article>
  );
}
