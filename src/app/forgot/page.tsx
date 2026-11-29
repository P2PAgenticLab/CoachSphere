"use client";

import Link from "next/link";
import { useState } from "react";
import { apiBase } from "@/lib/auth/client";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [devLink, setDevLink] = useState("");

  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="font-serif text-4xl tracking-tight">Reset your password</h1>
      <p className="mt-3 text-sm text-muted">
        If the account exists, a reset link is sent when SMTP is configured. In development the link is shown here.
      </p>
      <form
        className="mt-8 space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          setNote("");
          setDevLink("");
          const response = await fetch(`${apiBase()}/v1/auth/forgot`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
          const body = (await response.json()) as { detail?: string; devResetUrl?: string };
          if (!response.ok) {
            setNote(typeof body.detail === "string" ? body.detail : "The reset link was not created.");
            return;
          }
          setNote("If that account exists, the reset link is ready.");
          if (body.devResetUrl) setDevLink(body.devResetUrl);
        }}
      >
        <label className="block text-sm font-semibold" htmlFor="forgot-email">
          Email
          <input
            id="forgot-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2"
            required
          />
        </label>
        {note ? <p className="text-sm">{note}</p> : null}
        {devLink ? (
          <p>
            <Link href={devLink} className="font-semibold text-copper-deep">
              Open the reset link
            </Link>
          </p>
        ) : null}
        <button type="submit" className="rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
          Send reset link
        </button>
      </form>
    </main>
  );
}
