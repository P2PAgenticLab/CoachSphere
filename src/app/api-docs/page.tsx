import type { Metadata } from "next";
import { operations } from "@/lib/api/generated";

export const metadata: Metadata = { title: "API" };

export default function ApiDocsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">P2P Softtek LLC</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight">API</h1>
      <p className="mt-2 text-muted">
        The machine-readable spec is the API service at /openapi.json. Interactive docs stay on that service at /docs.
        This page lists the operations in the typed client generated from that spec.
      </p>
      <table className="mt-6 w-full border-collapse text-sm">
        <thead>
          <tr className="text-left">
            <th className="py-2">Method</th>
            <th className="py-2">Path</th>
            <th className="py-2">Operation</th>
          </tr>
        </thead>
        <tbody>
          {operations.map((operation) => (
            <tr key={operation.operationId} className="border-t border-line">
              <td className="py-2">{operation.method}</td>
              <td className="py-2">{operation.path}</td>
              <td className="py-2">{operation.operationId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
