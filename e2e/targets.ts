const web = process.env.E2E_WEB_URL;
const api = process.env.E2E_API_URL;

if ((web && !api) || (api && !web)) {
  throw new Error("Set both E2E_WEB_URL and E2E_API_URL to run against a deployment.");
}

export const webBase = web ?? "http://localhost:3012";
export const apiBase = api ?? "http://localhost:8092";
export const againstDeployment = Boolean(web && api);
