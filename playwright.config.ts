import { defineConfig } from "@playwright/test";

const api = "http://127.0.0.1:8092";
const web = "http://localhost:3012";

export default defineConfig({
  testDir: "e2e",
  timeout: 120_000,
  expect: { timeout: 20_000 },
  use: { baseURL: web },
  webServer: [
    {
      command: "mkdir -p data && python -m alembic upgrade head && python -m uvicorn app.main:app --host 127.0.0.1 --port 8092",
      cwd: "backend",
      url: `${api}/healthz`,
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        ...process.env,
        JWT_SECRET: "e2e-secret",
        DATABASE_URL: "sqlite+aiosqlite:///./data/e2e.sqlite",
        CORS_ORIGINS: web,
        ADMIN_EMAILS: "e2e-admin@p2psofttek.com,e2e-grade-admin@p2psofttek.com",
      },
    },
    {
      command: "npx next dev --port 3012 --hostname localhost",
      url: web,
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        ...process.env,
        NEXT_PUBLIC_API_URL: api,
      },
    },
  ],
});
