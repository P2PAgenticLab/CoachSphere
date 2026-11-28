"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PublicCatalog } from "@/lib/content/types";
import { inferSkills, skillGaps, type SkillGap, type SkillInference } from "@/lib/taxonomy/infer";
import type { RoleProfile, Skill } from "@/lib/taxonomy/schema";
import { TopBar } from "./top-bar";
import { useLearner } from "./use-learner";

const INTAKE_KEY = "coachsphere.intake.v1";

export function IntakeScreen({
  catalog,
  skills,
  roles,
}: {
  catalog: PublicCatalog;
  skills: Skill[];
  roles: RoleProfile[];
}) {
  const learner = useLearner();
  const [text, setText] = useState("");
  const [roleId, setRoleId] = useState(roles[0]?.id ?? "data-engineer");
  const [inferences, setInferences] = useState<SkillInference[] | null>(null);
  const role = roles.find((item) => item.id === roleId) ?? roles[0];
  const skillTitle = useMemo(() => new Map(skills.map((skill) => [skill.id, skill.title])), [skills]);
  const gaps = inferences && role ? skillGaps(inferences, role.skills) : [];

  if (!learner.ready) return <p className="px-6 py-16 text-muted">Opening intake…</p>;
  if (!learner.profile) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="font-serif text-4xl">Choose a track first</h1>
        <Link href="/" className="mt-6 inline-block font-semibold text-copper-deep">
          Set up a learner
        </Link>
      </main>
    );
  }

  return (
    <>
      <TopBar catalog={catalog} profile={learner.profile} onTrackChange={learner.setTrack} />
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">LinkedIn intake</p>
        <h1 className="mt-2 font-serif text-4xl tracking-tight">Paste the profile. We will not call LinkedIn.</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Copy the About, experience, and skills sections. CoachSphere matches that text to the skills taxonomy and compares it with a target role. Nothing is sent to LinkedIn. Or{" "}
          <Link href="/intake/conversation" className="font-semibold text-copper-deep">
            answer one question at a time
          </Link>{" "}
          and let the coach write the plan.
        </p>
        <form
          className="mt-8 space-y-4 rounded-2xl border border-line bg-card p-5"
          onSubmit={(event) => {
            event.preventDefault();
            const next = inferSkills(text, skills);
            setInferences(next);
            window.localStorage.setItem(
              INTAKE_KEY,
              JSON.stringify({
                roleId,
                roleTitle: role?.title ?? roleId,
                text,
                inferences: next,
                savedAt: new Date().toISOString(),
              }),
            );
          }}
        >
          <label htmlFor="target-role" className="text-sm font-semibold">
            Target role
          </label>
          <select
            id="target-role"
            value={roleId}
            onChange={(event) => setRoleId(event.target.value)}
            className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-2"
          >
            {roles.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
          <p className="text-sm text-muted">{role?.summary}</p>
          <label htmlFor="profile-text" className="block text-sm font-semibold">
            Profile text
          </label>
          <textarea
            id="profile-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={10}
            className="w-full rounded-xl border border-line bg-paper px-3 py-2"
            placeholder="Senior analytics engineer. Built dbt models and Snowflake warehouses..."
          />
          <button type="submit" className="rounded-full bg-copper px-5 py-2.5 font-semibold text-paper">
            Read the profile
          </button>
        </form>
        {inferences ? (
          <section className="mt-8 space-y-6">
            <div>
              <h2 className="font-serif text-3xl">Signals in the text</h2>
              {inferences.length === 0 ? (
                <p className="mt-2 text-muted">No taxonomy skills were named. Add tools, domains, or titles and read it again.</p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {inferences.map((item) => (
                    <li key={item.skillId} className="rounded-2xl border border-line bg-card px-4 py-3">
                      <p className="font-semibold">
                        {skillTitle.get(item.skillId)} · {item.level}
                      </p>
                      <p className="text-sm text-muted">{item.evidence}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <GapList gaps={gaps} skillTitle={skillTitle} />
            <p className="text-sm">
              <Link href="/plan" className="font-semibold text-copper-deep">
                Build a lesson plan
              </Link>{" "}
              for the published data engineering path while the other gaps wait on later lessons.
            </p>
          </section>
        ) : null}
      </main>
    </>
  );
}

function GapList({ gaps, skillTitle }: { gaps: SkillGap[]; skillTitle: Map<string, string> }) {
  return (
    <div>
      <h2 className="font-serif text-3xl">Gaps against the role</h2>
      {gaps.length === 0 ? (
        <p className="mt-2 text-muted">The text already meets every target on this role. That is only as good as the paste.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {gaps.map((gap) => (
            <li key={gap.skillId} className="rounded-2xl border border-line bg-card px-4 py-3 text-sm">
              <span className="font-semibold">{skillTitle.get(gap.skillId)}</span>
              {" · "}
              {gap.inferredLevel ?? "not mentioned"} to {gap.targetLevel}
              {" · "}
              {gap.levelsShort} level{gap.levelsShort === 1 ? "" : "s"} short
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
