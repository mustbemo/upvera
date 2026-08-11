import { NextResponse } from "next/server";
import { runCronChecks } from "@/lib/cron-logic";
import { getAppSession } from "@/lib/auth/server";
import { timingSafeEqual } from "node:crypto";

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

export async function GET(req: Request) {
  try {
    // 1. SECURITY CHECK (CRON SECRET VALIDATION)
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET?.trim();

    if (!cronSecret) {
      return NextResponse.json(
        { error: "CRON_SECRET is not configured in production environment." },
        { status: 500 },
      );
    }

    if (!authHeader || !safeEqual(authHeader, `Bearer ${cronSecret}`)) {
      return NextResponse.json(
        { error: "Unauthorized Cron Request" },
        { status: 401 },
      );
    }

    // 2. RUN CHECKS
    const summary = await runCronChecks();

    return NextResponse.json(
      summary,
      { status: 200 },
    );
  } catch (err) {
    console.log("Error fetching and checking URLs:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { message: "Internal Server Error", error: message },
      { status: 500 },
    );
  }
}

export async function POST() {
  try {
    const session = await getAppSession();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { message, result } = await runCronChecks(true, session.user.id);
    return NextResponse.json({ message, result }, { status: 200 });
  } catch (error) {
    console.error("Manual monitor check failed:", error);
    return NextResponse.json(
      { error: "Unable to run a manual monitor check" },
      { status: 500 },
    );
  }
}
