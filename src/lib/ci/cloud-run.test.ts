import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

const dockerfile = fs.readFileSync(path.join(process.cwd(), "Dockerfile"), "utf8");
const workflow = fs.readFileSync(path.join(process.cwd(), ".github", "workflows", "deploy-cloud-run.yml"), "utf8");
const deployDoc = fs.readFileSync(path.join(process.cwd(), "docs", "deploy-cloud-run.md"), "utf8");

describe("Cloud Run packaging", () => {
  it("builds a non-root image and skips deploy until GCP variables exist", () => {
    assert.match(dockerfile, /FROM python:3\.12-slim AS build/);
    assert.match(dockerfile, /USER appuser/);
    assert.equal(dockerfile.includes("USER root"), false);
    assert.match(dockerfile, /\$\{PORT:-8080\}/);
    assert.match(workflow, /vars\.GCP_PROJECT_ID != ''/);
    assert.match(workflow, /vars\.GCP_WIF_PROVIDER/);
    assert.match(workflow, /artifactregistry|docker\.pkg\.dev/);
    assert.match(workflow, /gcloud run deploy/);
    assert.match(workflow, /--min-instances 0/);
    assert.match(workflow, /alembic,upgrade,head/);
    assert.match(workflow, /gcloud run jobs execute/);
    assert.ok(workflow.indexOf("gcloud run jobs execute") < workflow.indexOf("gcloud run deploy"));
    assert.match(workflow, /httpGet\.path=\/readyz/);
    assert.match(workflow, /httpGet\.path=\/healthz/);
    assert.match(workflow, /startup-probe/);
    assert.match(workflow, /liveness-probe/);
    assert.match(deployDoc, /--add-cloudsql-instances/);
    assert.match(deployDoc, /cloud-sql-python-connector/);
    assert.match(deployDoc, /alembic upgrade head/);
    assert.match(deployDoc, /\/cloudsql\/PROJECT:REGION:INSTANCE/);
  });
});
