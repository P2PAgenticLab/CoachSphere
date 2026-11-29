import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { translate } from "../i18n/messages";

describe("locale catalogs", () => {
  it("keeps Telugu and Hindi on English until a translation is added", () => {
    assert.equal(translate("en", "language"), "Language");
    assert.equal(translate("te", "telugu"), "Telugu");
    assert.equal(translate("hi", "hindi"), "Hindi");
    assert.equal(translate("fr", "profile"), "Profile");
  });
});
