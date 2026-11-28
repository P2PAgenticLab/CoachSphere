import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-20">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">CoachSphere</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight">That lesson is not on the desk.</h1>
      <p className="mt-3 text-muted">Outlined subjects do not have pages yet. Start from a published dbt or Snowflake lesson.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-spruce px-5 py-2.5 font-semibold text-paper">
        Back to the desk
      </Link>
    </main>
  );
}
