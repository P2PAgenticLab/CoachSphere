"use client";

import { useEffect, useState } from "react";
import { apiBase } from "@/lib/auth/client";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";
import { linkedInAddCertificationUrl } from "@/lib/certificates/linkedin";

type CertificateView = {
  id: string;
  title: string;
  learner: string;
  score: number;
  issuedOn: string;
  issuer: string;
  brandName?: string;
  logoUrl?: string;
  brandColor?: string;
};

export function VerifyCertificate({ id }: { id: string }) {
  const locale = useLocale();
  const [record, setRecord] = useState<CertificateView | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${apiBase()}/v1/certificates/${id}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("missing");
        return response.json() as Promise<CertificateView>;
      })
      .then((body) => {
        if (!cancelled) setRecord(body);
      })
      .catch(() => {
        if (!cancelled) setMissing(true);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const status = record
    ? `${record.title}. Awarded to ${record.learner}. ${Math.round(record.score * 100)} percent.`
    : missing
      ? translate(locale, "certificateMissing")
      : translate(locale, "certificateLookup");

  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">P2P Softtek LLC</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight">{translate(locale, "certificateCheck")}</h1>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      {record ? (
        <section
          className="mt-8 rounded-2xl border bg-card p-6"
          style={{ borderColor: record.brandColor || undefined }}
        >
          {record.logoUrl ? (
            <img src={record.logoUrl} alt="" className="mb-3 h-10 w-auto" />
          ) : null}
          {record.brandName ? <p className="text-sm font-semibold">{record.brandName}</p> : null}
          <h2 className="font-serif text-2xl">{record.title}</h2>
          <p className="mt-3">Awarded to {record.learner}</p>
          <p className="mt-1">{Math.round(record.score * 100)} percent · {record.issuedOn}</p>
          <p className="mt-1 text-sm text-muted">Issued by {record.issuer}</p>
          <p className="mt-3 text-sm">Certificate {record.id}</p>
          <p className="mt-3 text-sm text-muted">This page is public. Anyone with the link can confirm the name, the title, and the score.</p>
          <p className="mt-4 flex flex-wrap gap-4">
            <a
              className="font-semibold text-copper-deep"
              href={`${apiBase()}/v1/certificates/${record.id}/pdf`}
              aria-label={`${translate(locale, "certificatePdf")} ${record.title}`}
            >
              {translate(locale, "certificatePdf")}
            </a>
            <LinkedInShare record={record} />
          </p>
        </section>
      ) : null}
      {missing ? <p className="mt-8 text-muted">{translate(locale, "certificateMissing")}</p> : null}
      {!record && !missing ? <p className="mt-8 text-muted">{translate(locale, "certificateLookup")}</p> : null}
    </main>
  );
}

function LinkedInShare({ record }: { record: CertificateView }) {
  const locale = useLocale();
  return (
    <button
      type="button"
      className="font-semibold text-copper-deep"
      onClick={() => {
        const href = linkedInAddCertificationUrl({
          name: record.title,
          organizationName: record.issuer,
          issuedOn: record.issuedOn,
          certUrl: `${window.location.origin}/verify/${record.id}`,
          certId: record.id,
        });
        window.open(href, "_blank", "noopener,noreferrer");
      }}
    >
      {translate(locale, "certificateLinkedIn")}
    </button>
  );
}
