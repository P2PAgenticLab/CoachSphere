import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { linkedInAddCertificationUrl } from "../certificates/linkedin";

describe("LinkedIn certificate share", () => {
  it("builds an Add to profile URL and does not call LinkedIn", () => {
    const url = linkedInAddCertificationUrl({
      name: "P2P Agentic AI — Pega BSA Certificate",
      organizationName: "P2P Softtek LLC",
      issuedOn: "2026-11-29",
      certUrl: "https://coach.example/verify/abc",
      certId: "abc",
    });
    const parsed = new URL(url);
    assert.equal(parsed.origin, "https://www.linkedin.com");
    assert.equal(parsed.pathname, "/profile/add");
    assert.equal(parsed.searchParams.get("startTask"), "CERTIFICATION_NAME");
    assert.equal(parsed.searchParams.get("organizationName"), "P2P Softtek LLC");
    assert.equal(parsed.searchParams.get("issueYear"), "2026");
    assert.equal(parsed.searchParams.get("issueMonth"), "11");
    assert.equal(parsed.searchParams.get("certId"), "abc");
    assert.match(parsed.searchParams.get("certUrl") ?? "", /\/verify\/abc$/);
  });
});
