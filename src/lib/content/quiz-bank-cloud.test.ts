import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";
import { loadTaxonomy } from "../taxonomy/load";

describe("Cloud and DevOps starter", () => {
  it("publishes Docker, CI/CD, and Cloud Run with ten questions mapped to the role", () => {
    const catalog = loadCatalog();
    const subject = catalog.subjects.find((item) => item.id === "cloud-devops");
    assert.equal(subject?.status, "published");
    const course = subject?.modules.find((item) => item.id === "starter");
    assert.deepEqual(
      course?.lessons.map((lesson) => lesson.id),
      ["docker", "ci-cd", "cloud-run"],
    );
    for (const lesson of course?.lessons ?? []) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
    }
    const role = loadTaxonomy().roles.find((item) => item.id === "cloud-devops-engineer");
    assert.equal(role?.title, "Cloud and DevOps Engineer");
    const skills = loadTaxonomy().skills;
    const docker = skills.find((item) => item.id === "cloud-foundations");
    const pipeline = skills.find((item) => item.id === "cicd");
    const secrets = skills.find((item) => item.id === "environments-and-secrets");
    assert.ok(docker?.recommendedLessons.some((lesson) => lesson.lessonId === "docker"));
    assert.ok(pipeline?.recommendedLessons.some((lesson) => lesson.lessonId === "ci-cd"));
    assert.ok(secrets?.recommendedLessons.some((lesson) => lesson.lessonId === "cloud-run"));
  });
});
