"""Write the OpenAPI document and a small typed TypeScript client."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def operation_rows(spec: dict) -> list[dict]:
    rows = []
    for path, methods in sorted(spec.get("paths", {}).items()):
        for method, operation in sorted(methods.items()):
            if method.startswith("x-") or not isinstance(operation, dict):
                continue
            operation_id = str(operation.get("operationId") or f"{method}_{path.strip('/').replace('/', '_')}")
            rows.append({"operationId": operation_id, "method": method.upper(), "path": path})
    return rows


def render_typescript(rows: list[dict]) -> str:
    lines = [
        "/* Generated from the FastAPI OpenAPI document. Do not edit by hand. */",
        "",
        "export type ApiOperation = {",
        "  readonly operationId: string;",
        "  readonly method: string;",
        "  readonly path: string;",
        "};",
        "",
        "export const operations = [",
    ]
    for row in rows:
        lines.append(
            "  { operationId: %s, method: %s, path: %s },"
            % (json.dumps(row["operationId"]), json.dumps(row["method"]), json.dumps(row["path"]))
        )
    lines.extend(
        [
            "] as const satisfies readonly ApiOperation[];",
            "",
            "export type OperationId = (typeof operations)[number][\"operationId\"];",
            "",
            "export function findOperation(operationId: OperationId): ApiOperation {",
            "  const found = operations.find((item) => item.operationId === operationId);",
            "  if (!found) throw new Error(`Unknown operation ${operationId}`);",
            "  return found;",
            "}",
            "",
            "export async function callOperation(",
            "  baseUrl: string,",
            "  operationId: OperationId,",
            "  init: RequestInit = {},",
            "): Promise<Response> {",
            "  const operation = findOperation(operationId);",
            "  return fetch(`${baseUrl}${operation.path}`, { ...init, method: operation.method });",
            "}",
            "",
        ]
    )
    return "\n".join(lines)


def main() -> None:
    from app.main import app

    spec = app.openapi()
    rows = operation_rows(spec)
    (ROOT / "docs" / "openapi.json").write_text(json.dumps(spec, indent=2) + "\n")
    target = ROOT / "src" / "lib" / "api"
    target.mkdir(parents=True, exist_ok=True)
    (target / "generated.ts").write_text(render_typescript(rows))
    print(f"wrote {len(rows)} operations")


if __name__ == "__main__":
    main()
