import { prisma, withPostgresAdvisoryLock } from "@/lib/prisma";
import { probeMonitorUrl } from "@/lib/monitor-url";
import { escapeTelegramHtml, sendTelegramAlert } from "@/lib/telegram";

const CRON_LOCK_ID = 1_431_324_741;
const REQUEST_TIMEOUT_MS = 10_000;
const DEFAULT_CHECK_CONCURRENCY = 5;
const DEFAULT_PING_RETENTION_DAYS = 30;

type CronCheckResult = {
  message: string;
  result: PromiseSettledResult<number>[];
  skipped?: boolean;
  deletedPings?: number;
};

function positiveIntegerFromEnv(
  value: string | undefined,
  fallback: number,
  maximum: number,
) {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isInteger(parsed) && parsed > 0
    ? Math.min(parsed, maximum)
    : fallback;
}

async function settleWithConcurrency<T>(
  tasks: Array<() => Promise<T>>,
  concurrency: number,
) {
  const results: PromiseSettledResult<T>[] = [];

  for (let index = 0; index < tasks.length; index += concurrency) {
    const batch = tasks.slice(index, index + concurrency).map((task) => task());
    results.push(...(await Promise.allSettled(batch)));
  }

  return results;
}

async function removeExpiredPings() {
  const retentionDays = positiveIntegerFromEnv(
    process.env.PING_RETENTION_DAYS,
    DEFAULT_PING_RETENTION_DAYS,
    365,
  );
  const cutoff = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000);
  const { count } = await prisma.ping.deleteMany({
    where: { createdAt: { lt: cutoff } },
  });
  return count;
}

async function performCronChecks(
  force = false,
  userId?: string,
): Promise<CronCheckResult> {
  const monitors = await prisma.monitor.findMany({
    where: { isActive: true, ...(userId ? { userId } : {}) },
    include: {
      user: {
        select: { telegramChatId: true },
      },
    },
  });

  const now = new Date();
  const monitorsToCheck = force
    ? monitors
    : monitors.filter((monitor) => {
        if (!monitor.lastChecked) return true;
        const intervalMinutes = Math.max(5, monitor.interval);
        return (
          now.getTime() >=
          monitor.lastChecked.getTime() + intervalMinutes * 60 * 1000
        );
      });

  const concurrency = positiveIntegerFromEnv(
    process.env.MONITOR_CHECK_CONCURRENCY,
    DEFAULT_CHECK_CONCURRENCY,
    10,
  );

  const tasks = monitorsToCheck.map((monitor) => async () => {
    const startTime = performance.now();
    let isUp = false;
    let statusCode = 0;

    try {
      const response = await probeMonitorUrl(monitor.url, {
        timeoutMs: REQUEST_TIMEOUT_MS,
      });
      statusCode = response.status;
      isUp = statusCode >= 200 && statusCode < 400;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`[CronCheck] FAILED for monitor ${monitor.id}: ${errorMessage}`);
    }

    const responseTime = Math.round(performance.now() - startTime);
    const newStatus = isUp ? "UP" : "DOWN";
    const previousStatus = monitor.status;
    const totalChecks = (monitor.totalChecks || 0) + 1;
    const failedChecks = (monitor.failedChecks || 0) + (isUp ? 0 : 1);
    const uptimePercent = Math.max(
      0,
      Math.min(100, ((totalChecks - failedChecks) / totalChecks) * 100),
    );

    await prisma.$transaction(async (transaction) => {
      await transaction.monitor.update({
        where: { id: monitor.id },
        data: {
          status: newStatus,
          lastChecked: new Date(),
          responseTime,
          totalChecks,
          failedChecks,
          uptimePercent,
        },
      });

      await transaction.ping.create({
        data: {
          monitorId: monitor.id,
          status: newStatus,
          responseTime,
        },
      });

      if (newStatus === "DOWN" && previousStatus !== "DOWN") {
        await transaction.incident.create({
          data: {
            monitorId: monitor.id,
            status: "ONGOING",
            description: `Monitor went down. Status code: ${statusCode || "Timeout"}`,
          },
        });
      } else if (newStatus === "UP" && previousStatus === "DOWN") {
        const ongoingIncident = await transaction.incident.findFirst({
          where: { monitorId: monitor.id, status: "ONGOING" },
          orderBy: { startedAt: "desc" },
        });

        if (ongoingIncident) {
          await transaction.incident.update({
            where: { id: ongoingIncident.id },
            data: { status: "RESOLVED", resolvedAt: new Date() },
          });
        }
      }
    });

    if (monitor.user?.telegramChatId && previousStatus !== newStatus) {
      const name = escapeTelegramHtml(monitor.name);
      const url = escapeTelegramHtml(monitor.url);
      const checkedAt = escapeTelegramHtml(new Date().toISOString());
      let message: string | null = null;

      if (previousStatus === "PENDING" && newStatus === "UP") {
        message = `
🚀 <b>MONITORING STARTED: Website is Online!</b>

📌 <b>Name:</b> ${name}
🌐 <b>URL:</b> ${url}
⚡ <b>Response Time:</b> ${responseTime}ms
🕒 <b>Time:</b> ${checkedAt}
        `.trim();
      } else if (newStatus === "DOWN") {
        message = `
🚨 <b>ALERT: Website Down!</b>

📌 <b>Name:</b> ${name}
🌐 <b>URL:</b> ${url}
⚠️ <b>Status Code:</b> ${statusCode || "No Response / Timeout"}
⏱️ <b>Response Time:</b> ${responseTime}ms
🕒 <b>Time:</b> ${checkedAt}
        `.trim();
      } else if (newStatus === "UP" && previousStatus === "DOWN") {
        message = `
✅ <b>RECOVERY: Website Back Online!</b>

📌 <b>Name:</b> ${name}
🌐 <b>URL:</b> ${url}
⚡ <b>Response Time:</b> ${responseTime}ms
🕒 <b>Time:</b> ${checkedAt}
        `.trim();
      }

      if (message) {
        await sendTelegramAlert(monitor.user.telegramChatId, message);
      }
    }

    return monitor.id;
  });

  const result = await settleWithConcurrency(tasks, concurrency);
  const deletedPings = await removeExpiredPings();

  if (monitors.length === 0) {
    return { message: "No active monitors found", result, deletedPings };
  }

  if (monitorsToCheck.length === 0) {
    return {
      message: "No monitors are due for a check right now",
      result,
      deletedPings,
    };
  }

  return {
    message: `Checked ${monitorsToCheck.length} monitor(s)`,
    result,
    deletedPings,
  };
}

export async function runCronChecks(
  force = false,
  userId?: string,
): Promise<CronCheckResult> {
  const lockResult = await withPostgresAdvisoryLock(CRON_LOCK_ID, () =>
    performCronChecks(force, userId),
  );

  if (!lockResult.acquired) {
    return {
      message: "Another monitor check is already running",
      result: [],
      skipped: true,
    };
  }

  return lockResult.value;
}
