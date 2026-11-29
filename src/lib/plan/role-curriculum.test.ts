import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { toPublicCatalog } from "../content/public";
import { buildRoleCurriculum, firstRoleLesson, rolesContainingLesson } from "./role-curriculum";
import { isRolePlanGoal, LEARNER_ROLES } from "./role-goals";
import { loadRoleSources } from "./role-sources";

const catalog = toPublicCatalog(loadCatalog());
const roleSources = loadRoleSources();
const roleLabels = new Set(LEARNER_ROLES.map((role) => role.label));
const lessonTitles = new Set(
  catalog.subjects.flatMap((subject) => subject.modules.flatMap((courseModule) => courseModule.lessons.map((lesson) => lesson.title))),
);
// Internal module names a learner must never see as a navigation label. A role that shares a
// module's name (for example "Pega LSA") is a real role plan, so it is allowed.
const internalModuleNames = catalog.subjects
  .flatMap((subject) => subject.modules.map((courseModule) => courseModule.title))
  .filter((title) => !roleLabels.has(title));

describe("learner role curriculum", () => {
  const curriculum = buildRoleCurriculum({ catalog, roleSources, learnerRoleId: "pega-csa" });

  it("groups role plans under subject headings in a fixed order", () => {
    assert.deepEqual(
      curriculum.map((group) => group.group),
      ["Pega", "Python", "AI", "Data", "Cloud"],
    );
    assert.deepEqual(
      curriculum.find((group) => group.group === "Pega")?.roles.map((role) => role.title),
      ["Pega BSA", "Pega CSA", "Pega CSSA", "Pega LSA"],
    );
    const titles = curriculum.flatMap((group) => group.roles.map((role) => role.title));
    for (const label of ["Python developer", "Python backend", "AI engineer", "Cloud/DevOps", "Analytics engineer"]) {
      assert.ok(titles.includes(label), `${label} is a role plan`);
    }
  });

  it("never labels a group or role with an internal module name", () => {
    const labels = curriculum.flatMap((group) => [group.group, ...group.roles.map((role) => role.title)]);
    for (const label of labels) {
      assert.equal(internalModuleNames.includes(label), false, `"${label}" is an internal module name`);
    }
    for (const slug of ["BSA scope", "BSA outcome", "BSA stories", "BSA studio", "BSA checkpoints", "BSA final", "CSA depth", "CSA views", "CSA rules", "CSA practice"]) {
      assert.equal(labels.includes(slug), false, slug);
    }
  });

  it("lists lessons by their written titles in plan order", () => {
    const bsa = curriculum[0].roles.find((role) => role.id === "pega-bsa");
    assert.ok(bsa && bsa.lessons.length > 0);
    for (const role of curriculum.flatMap((group) => group.roles)) {
      for (const lesson of role.lessons) {
        assert.ok(lessonTitles.has(lesson.title), `${lesson.title} is a lesson title`);
        assert.equal(internalModuleNames.includes(lesson.title) && !lessonTitles.has(lesson.title), false);
      }
    }
    const order = catalog.subjects.flatMap((subject) =>
      subject.modules.flatMap((courseModule) => courseModule.lessons.map((lesson) => `${subject.id}/${lesson.id}`)),
    );
    const positions = bsa.lessons.map((lesson) => order.indexOf(`${lesson.subjectId}/${lesson.lessonId}`));
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  });

  it("marks only the intake role as the learner's", () => {
    const mine = curriculum.flatMap((group) => group.roles).filter((role) => role.isLearnerRole);
    assert.deepEqual(mine.map((role) => role.id), ["pega-csa"]);
  });

  it("reaches every published month 1 lesson through some role", () => {
    const reached = new Set(
      curriculum.flatMap((group) => group.roles.flatMap((role) => role.lessons.map((lesson) => `${lesson.subjectId}/${lesson.lessonId}`))),
    );
    for (const subject of catalog.subjects) {
      for (const courseModule of subject.modules) {
        for (const lesson of courseModule.lessons) {
          if (lesson.status !== "published" || lesson.planMonth === 2) continue;
          assert.ok(reached.has(`${subject.id}/${lesson.id}`), `${subject.id}/${lesson.id} is in a role plan`);
        }
      }
    }
  });

  it("keeps month 2 lessons out until that role is unlocked", () => {
    const month2 = new Set(
      catalog.subjects.flatMap((subject) =>
        subject.modules.flatMap((courseModule) =>
          courseModule.lessons.filter((lesson) => lesson.planMonth === 2).map((lesson) => `${subject.id}/${lesson.id}`),
        ),
      ),
    );
    assert.ok(month2.size > 0);
    const locked = curriculum.flatMap((group) => group.roles);
    assert.equal(locked.some((role) => role.advanced), false);
    assert.equal(
      locked.some((role) => role.lessons.some((lesson) => month2.has(`${lesson.subjectId}/${lesson.lessonId}`))),
      false,
    );
    const unlocked = buildRoleCurriculum({ catalog, roleSources, unlockedRoleIds: ["pega-bsa"] });
    const advanced = unlocked.flatMap((group) => group.roles).filter((role) => role.advanced);
    assert.deepEqual(advanced.map((role) => role.id), ["pega-bsa:advanced"]);
    assert.ok(advanced[0].lessons.every((lesson) => month2.has(`${lesson.subjectId}/${lesson.lessonId}`)));
  });

  it("finds the roles that hold a lesson and a role's first lesson", () => {
    const bsa = curriculum[0].roles[0];
    const first = firstRoleLesson(bsa);
    assert.ok(first);
    assert.ok(rolesContainingLesson(curriculum, first.subjectId, first.lessonId).includes("pega-bsa"));
  });
});

describe("saved plan goals", () => {
  it("accepts role plans and rejects internal module goals", () => {
    assert.equal(isRolePlanGoal("pega-bsa", roleSources), true);
    assert.equal(isRolePlanGoal("pega-bsa:advanced", roleSources), true);
    assert.equal(isRolePlanGoal("pega:bsa-scope", roleSources), false);
    assert.equal(isRolePlanGoal("pega", roleSources), false);
    assert.equal(isRolePlanGoal("pega-bsa:advanced:x", roleSources), false);
  });
});
