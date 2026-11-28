import type { Metadata } from "next";
import { VerifyCertificate } from "@/components/verify-certificate";

export const metadata: Metadata = { title: "Verify certificate" };

export default async function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <VerifyCertificate id={id} />;
}
