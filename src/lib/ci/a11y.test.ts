import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

const css = fs.readFileSync(path.join(process.cwd(), "src/app/globals.css"), "utf8");

function channel(hex: string, start: number): number {
  const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const color = hex.replace("#", "");
  return 0.2126 * channel(color, 0) + 0.7152 * channel(color, 2) + 0.0722 * channel(color, 4);
}

function contrast(background: string, foreground: string): number {
  const lighter = Math.max(luminance(background), luminance(foreground));
  const darker = Math.min(luminance(background), luminance(foreground));
  return (lighter + 0.05) / (darker + 0.05);
}

function color(name: string): string {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  assert.ok(match, name);
  return match[1];
}

describe("accessibility", () => {
  it("keeps text contrast at WCAG AA and shows a keyboard focus ring", () => {
    const paper = color("paper");
    const card = color("card");
    const pairs: Array<[string, string, string]> = [
      ["ink on paper", color("ink"), paper],
      ["muted on paper", color("muted"), paper],
      ["paper on spruce", paper, color("spruce")],
      ["paper on copper", paper, color("copper")],
      ["copper on paper", color("copper"), paper],
      ["good on paper", color("good"), paper],
      ["bad on card", color("bad"), card],
    ];
    for (const [label, foreground, background] of pairs) {
      assert.ok(contrast(background, foreground) >= 4.5, `${label} ${contrast(background, foreground).toFixed(2)}`);
    }
    assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*2px/);
  });

  it("labels the track control and gives the lesson tabs a keyboard move", () => {
    const topBar = fs.readFileSync(path.join(process.cwd(), "src/components/top-bar.tsx"), "utf8");
    const lesson = fs.readFileSync(path.join(process.cwd(), "src/components/lesson-studio.tsx"), "utf8");
    assert.match(topBar, /aria-label="Learner track"/);
    assert.match(topBar, /href="#main"/);
    assert.match(lesson, /id="main"/);
    assert.match(lesson, /ArrowRight/);
    assert.match(lesson, /aria-controls/);
  });
});
