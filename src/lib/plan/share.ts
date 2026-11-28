import type { PersonalPlan } from "./personal";

export function planSummary(plan: PersonalPlan): string {
  const gaps = plan.gaps.map((gap) => `${gap.skill} (${gap.current} to ${gap.target})`).join(", ");
  const sprint = plan.sprints[0];
  const first = sprint ? ` Week 1: ${sprint.goal}.` : "";
  const gapText = gaps ? ` Gaps: ${gaps}.` : "";
  return `I am studying ${plan.targetRole} on CoachSphere, ${plan.weeks} weeks at ${plan.hoursPerWeek} hours a week.${gapText}${first}`;
}

export function linkedInShareUrl(summary: string): string {
  const text = summary.trim().slice(0, 1200);
  return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
}

export function planPdf(plan: PersonalPlan): Uint8Array {
  const lines = [
    "P2P Softtek LLC",
    `${plan.weeks}-week plan`,
    plan.targetRole,
    `${plan.hoursPerWeek} hours per week`,
    ...plan.sprints.flatMap((sprint) => [`Sprint ${sprint.week}: ${sprint.goal}`, sprint.project]),
  ];
  return renderPdf(lines);
}

function renderPdf(lines: string[]): Uint8Array {
  const commands = ["BT", "/F1 16 Tf", "72 740 Td"];
  lines.forEach((line, index) => {
    if (index) commands.push("0 -24 Td");
    commands.push(`(${escapePdf(line)}) Tj`);
  });
  commands.push("ET");
  const stream = commands.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let body = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(body.length);
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (const offset of offsets.slice(1)) {
    body += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(body);
}

function escapePdf(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
