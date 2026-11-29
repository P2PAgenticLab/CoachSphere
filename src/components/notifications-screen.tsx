"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/auth/client";

type Notice = {
  id: string;
  kind: string;
  title: string;
  body: string;
  read: boolean;
};

const KIND_LABEL: Record<string, string> = {
  plan_day: "Plan day",
  mentor_comment: "Mentor",
  certificate: "Certificate",
};

export function NotificationsScreen() {
  const [rows, setRows] = useState<Notice[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/v1/me/notifications")
      .then(async (response) => {
        if (!response.ok) throw new Error("Sign in to read notifications.");
        return (await response.json()) as { notifications: Notice[] };
      })
      .then((body) => setRows(body.notifications))
      .catch((reason: Error) => setError(reason.message));
  }, []);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl tracking-tight">Notifications</h1>
          <p className="mt-2 text-muted">A plan day that is ready today, a mentor comment, and a certificate that was issued.</p>
        </div>
        {rows?.some((item) => !item.read) ? (
          <button
            type="button"
            className="rounded-full bg-spruce px-4 py-2 text-sm font-semibold text-paper"
            onClick={async () => {
              const response = await apiFetch("/v1/me/notifications/read-all", { method: "POST" });
              if (!response.ok) return;
              setRows((current) => (current ?? []).map((row) => ({ ...row, read: true })));
            }}
          >
            Mark all read
          </button>
        ) : null}
      </div>
      {error ? <p className="mt-6">{error}</p> : null}
      {rows && rows.length === 0 ? <p className="mt-6 text-muted">Nothing new.</p> : null}
      <ul className="mt-6 space-y-3">
        {(rows ?? []).map((item) => (
          <li key={item.id} className="rounded-2xl border border-line bg-card p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">{KIND_LABEL[item.kind] ?? item.kind}</p>
            <h2 className="mt-1 font-serif text-2xl">{item.title}</h2>
            <p className="mt-1">{item.body}</p>
            {item.read ? (
              <p className="mt-2 text-sm text-muted">Read</p>
            ) : (
              <button
                type="button"
                className="mt-3 rounded-full border border-line px-3 py-1 text-sm font-semibold"
                onClick={async () => {
                  const response = await apiFetch(`/v1/me/notifications/${item.id}/read`, { method: "POST" });
                  if (!response.ok) return;
                  setRows((current) => (current ?? []).map((row) => (row.id === item.id ? { ...row, read: true } : row)));
                }}
              >
                Mark read
              </button>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
