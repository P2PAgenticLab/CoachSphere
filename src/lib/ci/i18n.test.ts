import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { missingCatalogKeys, translate } from "../i18n/messages";

describe("locale catalogs", () => {
  it("keeps English as the source and falls back for an unknown locale", () => {
    assert.equal(translate("en", "language"), "Language");
    assert.equal(translate("en", "quizGrade"), "Grade quiz");
    assert.equal(translate("fr", "profile"), "Profile");
  });

  it("fills Telugu and Hindi for every intake, dashboard, quiz, and certificate key", () => {
    assert.deepEqual(missingCatalogKeys("te"), []);
    assert.deepEqual(missingCatalogKeys("hi"), []);
    assert.equal(translate("te", "intakeContinue"), "కొనసాగించు");
    assert.equal(translate("hi", "certificateCheck"), "प्रमाणपत्र जाँच");
    assert.notEqual(translate("te", "dashboardIssue"), translate("en", "dashboardIssue"));
    assert.notEqual(translate("hi", "quizGrade"), translate("en", "quizGrade"));
  });
});
