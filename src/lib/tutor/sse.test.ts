import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { consumeSse } from "./sse";

describe("coach SSE", () => {
  it("reads citation events and joins the reply chunks", () => {
    const body = [
      'event: citation',
      'data: {"lessonId":"csa-build-path","title":"Building the CSA case","excerpt":"Rules live in a ruleset."}',
      "",
      'event: delta',
      'data: {"text":"Name the " }',
      "",
      'event: delta',
      'data: {"text":"ruleset."}',
      "",
      'event: done',
      'data: {"mode":"demo","provider":"demo","model":"demo","citations":1}',
      "",
    ].join("\n") + "\n";
    const { events, rest } = consumeSse(body);
    assert.equal(rest, "");
    assert.equal(events[0]?.event, "citation");
    assert.equal(events[0]?.data.excerpt, "Rules live in a ruleset.");
    const reply = events
      .filter((event) => event.event === "delta")
      .map((event) => String(event.data.text))
      .join("");
    assert.equal(reply, "Name the ruleset.");
    assert.equal(events.at(-1)?.data.mode, "demo");
  });

  it("keeps a partial block for the next chunk", () => {
    const { events, rest } = consumeSse('event: delta\ndata: {"text":"Hi"}');
    assert.equal(events.length, 0);
    assert.match(rest, /delta/);
  });
});
