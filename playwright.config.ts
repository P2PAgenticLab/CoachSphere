import { defineConfig } from "@playwright/test";
import { againstDeployment, apiBase, webBase } from "./e2e/targets";

const apiUrl = new URL(apiBase);

export default defineConfig({
  testDir: "e2e",
  timeout: 120_000,
  expect: { timeout: 20_000 },
  use: { baseURL: webBase },
  webServer: againstDeployment
    ? undefined
    : [
        {
          command: `mkdir -p data && python -m alembic upgrade head && python -m uvicorn app.main:app --host 127.0.0.1 --port ${apiUrl.port}`,
          cwd: "backend",
          url: `${apiBase}/healthz`,
          reuseExistingServer: false,
          timeout: 120_000,
          env: {
            ...process.env,
            JWT_SECRET: "e2e-secret",
            DATABASE_URL: "sqlite+aiosqlite:///./data/e2e.sqlite",
            CORS_ORIGINS: webBase,
            ADMIN_EMAILS: "e2e-admin@p2psofttek.com,e2e-grade-admin@p2psofttek.com,e2e-progress-admin@p2psofttek.com",
          },
        },
        {
          command: `npx next dev --port ${new URL(webBase).port} --hostname localhost`,
          url: webBase,
          reuseExistingServer: false,
          timeout: 120_000,
          env: {
            ...process.env,
            NEXT_PUBLIC_API_URL: apiBase,
          },
        },
      ],
});
