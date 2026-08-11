import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

const QSTASH_API_URL = "https://qstash.upstash.io/v2/schedules";
const SCHEDULE_ID = "upvera-monitor-checks";
const SCHEDULE = "*/5 * * * *";

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

function withHttpsProtocol(value: string) {
  return value.includes("://") ? value : `https://${value}`;
}

function getProductionOrigin() {
  const configuredUrl =
    process.env.APP_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  if (!configuredUrl) return null;

  try {
    const url = new URL(withHttpsProtocol(configuredUrl.trim()));
    if (url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  const qstashToken = process.env.QSTASH_TOKEN?.trim();
  const authorization = request.headers.get("authorization");

  if (
    !cronSecret ||
    !authorization ||
    !safeEqual(authorization, `Bearer ${cronSecret}`)
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!qstashToken) {
    return NextResponse.json(
      { error: "QSTASH_TOKEN is not configured." },
      { status: 503 },
    );
  }

  const productionOrigin = getProductionOrigin();
  if (!productionOrigin) {
    return NextResponse.json(
      {
        error:
          "Set APP_URL to the HTTPS production origin before creating the QStash schedule.",
      },
      { status: 503 },
    );
  }

  const destination = `${productionOrigin}/api/cron/check`;
  const qstashResponse = await fetch(
    `${QSTASH_API_URL}/${encodeURIComponent(destination)}`,
    {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${qstashToken}`,
        "Content-Type": "text/plain",
        "Upstash-Cron": SCHEDULE,
        "Upstash-Forward-Authorization": `Bearer ${cronSecret}`,
        "Upstash-Method": "GET",
        "Upstash-Redact-Fields": "header[Authorization]",
        "Upstash-Retries": "1",
        "Upstash-Schedule-Id": SCHEDULE_ID,
        "Upstash-Timeout": "30s",
      },
      body: "",
    },
  );

  if (!qstashResponse.ok) {
    console.error(
      `QStash schedule setup failed with status ${qstashResponse.status}.`,
    );
    return NextResponse.json(
      {
        error: "QStash rejected the schedule configuration.",
        status: qstashResponse.status,
      },
      { status: 502 },
    );
  }

  const result = (await qstashResponse.json()) as { scheduleId?: string };
  return NextResponse.json({
    message: "QStash schedule created or updated.",
    scheduleId: result.scheduleId ?? SCHEDULE_ID,
    schedule: SCHEDULE,
    destination,
  });
}
