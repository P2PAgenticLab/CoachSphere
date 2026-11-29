import { Suspense } from "react";
import type { Metadata } from "next";
import { VerifyCertificate } from "@/components/verify-certificate";

export const metadata: Metadata = { title: "Verify certificate" };

export default function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-xl px-6 py-16">Checking the certificate…</main>}>
      <VerifiedCertificate params={params} />
    </Suspense>
  );
}

async function VerifiedCertificate({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <VerifyCertificate id={id} />;
}
