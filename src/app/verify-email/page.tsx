"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { apiBase } from "@/lib/auth/client";

const verifications = new Map<string, Promise<boolean>>();

function verifyOnce(token: string): Promise<boolean> {
  const existing = verifications.get(token);
  if (existing) return existing;
  const pending = fetch(`${apiBase()}/v1/auth/verify-email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  }).then((response) => response.ok);
  verifications.set(token, pending);
  return pending;
}

function VerifyForm() {
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const [state, setState] = useState<"working" | "done" | "failed">("working");

  useEffect(() => {
    let cancelled = false;
    async function run() {
      const ok = await verifyOnce(token);
      if (!cancelled) setState(ok ? "done" : "failed");
    }
    void run();
    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <main className="mx-auto max-w-md px-6 py-16">
      {state === "done" ? (
        <>
          <h1 className="font-serif text-4xl tracking-tight">Email verified</h1>
          <p className="mt-3 text-sm">
            <Link href="/login" className="font-semibold text-copper-deep">
              Sign in
            </Link>
          </p>
        </>
      ) : state === "failed" ? (
        <>
          <h1 className="font-serif text-4xl tracking-tight">Link not valid</h1>
          <p className="mt-3 text-sm">That verification link is invalid or expired.</p>
        </>
      ) : (
        <h1 className="font-serif text-4xl tracking-tight">Verifying email</h1>
      )}
    </main>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<main className="px-6 py-16">Verifying email…</main>}>
      <VerifyForm />
    </Suspense>
  );
}
