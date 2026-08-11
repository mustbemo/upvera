import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd());

const present = (key) => Boolean(process.env[key]?.trim());
const results = [];

function requireKeys(label, keys) {
  const missing = keys.filter((key) => !present(key));
  results.push({ label, status: missing.length ? `missing ${missing.join(", ")}` : "ready" });
}

function optionalGroup(label, keys) {
  const configured = keys.filter(present);
  const missing = keys.filter((key) => !present(key));
  const status = configured.length === 0
    ? "not configured (optional)"
    : missing.length === 0
      ? "ready"
      : `incomplete; missing ${missing.join(", ")}`;
  results.push({ label, status });
}

requireKeys("Core application", ["DATABASE_URL", "NEON_AUTH_BASE_URL", "NEON_AUTH_COOKIE_SECRET", "CRON_SECRET"]);
optionalGroup("GitHub OAuth", ["NEXT_PUBLIC_GITHUB_AUTH_ENABLED"]);
optionalGroup("QStash API setup", ["QSTASH_TOKEN"]);
optionalGroup("Canonical production URL override", ["APP_URL"]);
optionalGroup("Telegram", ["TELEGRAM_BOT_TOKEN", "NEXT_PUBLIC_TELEGRAM_BOT_USERNAME", "TELEGRAM_WEBHOOK_SECRET"]);
optionalGroup("Neon Object Storage", [
  "AWS_ENDPOINT_URL_S3",
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_REGION",
  "NEON_STORAGE_BUCKET",
]);

for (const result of results) {
  console.log(`${result.label}: ${result.status}`);
}

const hasIncomplete = results.some(({ status }) => status.startsWith("missing") || status.startsWith("incomplete"));
process.exitCode = hasIncomplete ? 1 : 0;
