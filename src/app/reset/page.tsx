"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { apiBase } from "@/lib/auth/client";

function ResetForm() {
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <main className="mx-auto max-w-md px-6 py-16">
        <h1 className="font-serif text-4xl tracking-tight">Password updated</h1>
        <p className="mt-3 text-sm">
          <Link href="/login" className="font-semibold text-copper-deep">
            Sign in
          </Link>
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="font-serif text-4xl tracking-tight">Choose a new password</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          setError("");
          const response = await fetch(`${apiBase()}/v1/auth/reset`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, password }),
          });
          const body = (await response.json()) as { detail?: string };
          if (!response.ok) {
            setError(typeof body.detail === "string" ? body.detail : "That reset link did not work.");
            return;
          }
          setDone(true);
        }}
      >
        <label className="block text-sm font-semibold" htmlFor="new-password">
          New password
          <input
            id="new-password"
            type="password"
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2"
            required
          />
        </label>
        {error ? <p className="text-sm text-bad">{error}</p> : null}
        <button type="submit" className="rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
          Update password
        </button>
      </form>
    </main>
  );
}

export default function ResetPage() {
  return (
    <Suspense fallback={<main className="px-6 py-16">Loading the reset form…</main>}>
      <ResetForm />
    </Suspense>
  );
}
