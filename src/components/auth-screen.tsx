"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiBase, saveToken } from "@/lib/auth/client";

export function AuthScreen({ mode }: { mode: "signup" | "login" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");

  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">CoachSphere</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight">{mode === "signup" ? "Create your login" : "Sign in"}</h1>
      <p className="mt-3 text-sm text-muted">
        Email and password. Google and LinkedIn sign-in can be added later. Your plan, quizzes, and certificates stay on this account.
      </p>
      <form
        className="mt-8 space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          setError("");
          const response = await fetch(`${apiBase()}/v1/auth/${mode === "signup" ? "signup" : "login"}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email,
              password,
              display_name: displayName || email.split("@")[0],
            }),
          });
          const body = (await response.json()) as { token?: string; detail?: string };
          if (!response.ok || !body.token) {
            setError(typeof body.detail === "string" ? body.detail : "That login did not work.");
            return;
          }
          saveToken(body.token);
          router.push("/dashboard");
        }}
      >
        {mode === "signup" ? (
          <label className="block text-sm font-semibold">
            Name
            <input
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2"
              required
            />
          </label>
        ) : null}
        <label className="block text-sm font-semibold">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2"
            required
          />
        </label>
        <label className="block text-sm font-semibold">
          Password
          <input
            type="password"
            value={password}
            minLength={8}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2"
            required
          />
        </label>
        {error ? <p className="text-sm text-bad">{error}</p> : null}
        <button type="submit" className="rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
          {mode === "signup" ? "Create account" : "Sign in"}
        </button>
      </form>
      <p className="mt-6 text-sm">
        {mode === "signup" ? (
          <Link href="/login" className="font-semibold text-copper-deep">
            I already have a login
          </Link>
        ) : (
          <Link href="/signup" className="font-semibold text-copper-deep">
            Create a login
          </Link>
        )}
      </p>
    </main>
  );
}
