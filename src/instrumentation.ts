import cron from "node-cron";

export async function register() {
  // Only run on Node.js runtime (not edge/browser)
  if (process.env.NEXT_RUNTIME === "nodejs") {

    // ----------------------------------------------------
    // External scheduling is the serverless-safe default. The legacy internal
    // one-minute trigger remains available only for a long-running Node process.
    // ----------------------------------------------------

    const cronMode = process.env.CRON_MODE?.toLowerCase() || "external";

    if (cronMode !== "internal") {
      console.log("⚡ Cron Mode: EXTERNAL (internal node-cron disabled)");
      console.log("   └─ QStash should call /api/cron/check every five minutes.");
      console.log("   └─ Set CRON_MODE=internal only on a long-running Node server.");
      return;
    }

    // Internal cron mode — runs on VPS, acts as primary or fallback
    console.log("🕒 Cron Mode: INTERNAL (node-cron running inside VPS process)");

    cron.schedule("* * * * *", async () => {
      try {
        console.log("🔄 Internal Cron Triggered: Checking monitors...");

        const { runCronChecks } = await import("./lib/cron-logic");
        const { message } = await runCronChecks();

        console.log(`✅ Cron check completed: ${message}`);

        // --- HEALTHCHECKS.IO (Dead Man's Switch) ---
        // If the ping URL is set in .env, hit it to let healthchecks.io know we are alive.
        if (process.env.HC_PING_URL) {
          fetch(process.env.HC_PING_URL)
            .then(() => console.log("💓 Heartbeat sent to healthchecks.io"))
            .catch((e) => console.error("❌ Failed to send heartbeat:", e));
        }
      } catch (error) {
        console.error("❌ Internal cron failed:", error);
        
        // Ping healthchecks.io with a /fail signal if something crashed internally
        if (process.env.HC_PING_URL) {
          fetch(`${process.env.HC_PING_URL}/fail`)
            .catch(() => {});
        }
      }
    });

    console.log("   └─ Legacy trigger wakes every 1 minute; monitors remain limited to 5+ minute intervals.");
    console.log("   └─ Use CRON_MODE=external for QStash/serverless deployments.");
  }
}
