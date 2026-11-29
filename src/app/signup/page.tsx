import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthScreen } from "@/components/auth-screen";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string }>;
}) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-md px-6 py-16">Loading sign up…</main>}>
      <SignupForm searchParams={searchParams} />
    </Suspense>
  );
}

async function SignupForm({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string }>;
}) {
  const params = await searchParams;
  return <AuthScreen mode="signup" invite={params.invite} />;
}
