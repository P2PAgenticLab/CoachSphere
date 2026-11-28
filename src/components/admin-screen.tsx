"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/auth/client";

type Row = {
  id: string;
  email: string;
  displayName: string;
  percentComplete: number;
  streak: number;
  hoursSpent: number;
  certificate: string | null;
};

export function AdminScreen() {
  const router = useRouter();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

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
      .catch((reason: Error) => setError(reason.message));
  }, [router]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="font-serif text-4xl tracking-tight">Learners</h1>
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
      {error ? <p className="mt-6 text-bad">{error}</p> : null}
      {rows ? (
        <table className="mt-6 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="py-2">Learner</th>
              <th>Complete</th>
              <th>Streak</th>
              <th>Hours</th>
              <th>Certificate</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-line">
                <td className="py-2">
                  {row.displayName}
                  <span className="block text-muted">{row.email}</span>
                </td>
                <td>{Math.round(row.percentComplete * 100)}%</td>
                <td>{row.streak}</td>
                <td>{row.hoursSpent}</td>
                <td>{row.certificate ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </main>
  );
}
