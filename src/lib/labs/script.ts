import type { CodingTest } from "../content/types";

export type LabRun = {
  id: string;
  ok: boolean;
  error?: string;
};

export function buildLabScript(userCode: string, tests: CodingTest[]): string {
  const payload = JSON.stringify({
    userCode,
    tests: tests.map((test) => ({ id: test.id, code: test.code })),
  });
  return `import json
_payload = json.loads(${JSON.stringify(payload)})
results = []
ns = {"__name__": "learner"}
try:
    exec(_payload["userCode"], ns)
except Exception as exc:
    results.append({"id": "*", "ok": False, "error": type(exc).__name__})
else:
    for item in _payload["tests"]:
        try:
            exec(item["code"], ns)
            results.append({"id": item["id"], "ok": True})
        except Exception as exc:
            results.append({"id": item["id"], "ok": False, "error": type(exc).__name__})
results
`;
}

export function scoreLab(results: LabRun[], tests: CodingTest[]): { passed: number; total: number } {
  const ok = new Set(results.filter((result) => result.ok).map((result) => result.id));
  return {
    passed: tests.filter((test) => ok.has(test.id)).length,
    total: tests.length,
  };
}
