"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/auth/client";
import { translate } from "@/lib/i18n/messages";
import { useLocale } from "@/lib/i18n/use-locale";

type SkillScore = {
  id: string;
  title: string;
  area: string;
  score: number;
};

export function ProfileScreen() {
  const locale = useLocale();
  const [learner, setLearner] = useState("");
  const [skills, setSkills] = useState<SkillScore[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/v1/me/profile")
      .then(async (response) => {
        if (!response.ok) throw new Error(translate(locale, "settingsSignIn"));
        return (await response.json()) as { learner: string; skills: SkillScore[] };
      })
      .then((body) => {
        setLearner(body.learner);
        setSkills(body.skills);
      })
      .catch((reason: Error) => setError(reason.message));
  }, [locale]);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{translate(locale, "profileEyebrow")}</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight">{learner || translate(locale, "profile")}</h1>
      <p className="mt-2 text-muted">Scores come from quizzes and passing capstones. A skill with no attempt stays off the radar.</p>
      {error ? <p className="mt-6">{error}</p> : null}
      {skills && skills.length >= 3 ? <SkillsRadar skills={skills} /> : null}
      {skills && skills.length === 0 ? <p className="mt-6 text-muted">{translate(locale, "profileEmpty")}</p> : null}
      {skills && skills.length > 0 ? (
        <table className="mt-6 w-full border-collapse text-sm">
          <caption className="sr-only">Skills radar</caption>
          <thead>
            <tr className="text-left">
              <th className="py-2">Skill</th>
              <th className="py-2">Area</th>
              <th className="py-2">Score</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill.id} className="border-t border-line">
                <td className="py-2">{skill.title}</td>
                <td className="py-2">{skill.area}</td>
                <td className="py-2">{Math.round(skill.score * 100)} percent</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </main>
  );
}

function SkillsRadar({ skills }: { skills: SkillScore[] }) {
  const size = 280;
  const center = size / 2;
  const radius = 100;
  const points = skills.map((skill, index) => {
    const angle = (Math.PI * 2 * index) / skills.length - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * radius * skill.score,
      y: center + Math.sin(angle) * radius * skill.score,
      labelX: center + Math.cos(angle) * (radius + 28),
      labelY: center + Math.sin(angle) * (radius + 28),
      title: skill.title,
    };
  });
  const polygon = points.map((point) => `${point.x},${point.y}`).join(" ");
  return (
    <svg role="img" aria-label="Skills radar" viewBox={`0 0 ${size} ${size}`} className="mx-auto mt-6 h-72 w-72">
      <circle cx={center} cy={center} r={radius} fill="none" stroke="currentColor" opacity="0.2" />
      <polygon points={polygon} fill="currentColor" opacity="0.25" stroke="currentColor" />
      {points.map((point) => (
        <text key={point.title} x={point.labelX} y={point.labelY} textAnchor="middle" fontSize="10">
          {point.title}
        </text>
      ))}
    </svg>
  );
}
