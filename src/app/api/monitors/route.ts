import { prisma } from "@/lib/prisma";
import { getAppSession } from "@/lib/auth/server";
import { NextResponse } from "next/server";
import { rateLimit, getIP } from "@/lib/rate-limit";
import {
  MIN_MONITOR_INTERVAL_MINUTES,
  parseMonitorInterval,
} from "@/lib/monitor-config";
import { MonitorUrlError, validateMonitorUrl } from "@/lib/monitor-url";
// ----------------------------------------------------
// 1. GET ALL MONITORS FOR LOGGED-IN USER (GET)
// ----------------------------------------------------
export async function GET() {
  try {
    const session = await getAppSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const monitors = await prisma.monitor.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ monitors }, { status: 200 });
  } catch (error) {
    console.error("Featch Monitors Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch monitors", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    )
  }
}

// ----------------------------------------------------
// 2. CREATE A NEW MONITOR (POST)
// ----------------------------------------------------

export async function POST(req: Request) {
  try {
    const ip = getIP(req);
    // Max 20 monitor creation attempts per minute per IP
    const { success, remaining } = rateLimit(`monitors_${ip}`, { limit: 20, windowMs: 60000 });
    if (!success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "X-RateLimit-Remaining": remaining.toString() } }
      );
    }

    const session = await getAppSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthirized" }, { status: 401 })
    }

    // Check Monitor Limit
    const currentMonitorsCount = await prisma.monitor.count({
      where: { userId: session.user.id }
    });

    if (currentMonitorsCount >= 10) {
      return NextResponse.json(
        { error: "Monitor limit reached. You can only create up to 10 monitors on the free tier." },
        { status: 403 }
      );
    }

    const body = await req.json() as Record<string, unknown>;
    const { name, url, interval } = body;

    // Field Validation
    if (typeof name !== "string" || !name.trim() || typeof url !== "string" || !url.trim()) {
      return NextResponse.json(
        { error: "Name and URL are required" },
        { status: 400 }
      )
    }

    if (name.trim().length > 100 || url.trim().length > 2048) {
      return NextResponse.json(
        { error: "Monitor name or URL is too long" },
        { status: 400 },
      );
    }

    const parsedInterval = interval === undefined
      ? MIN_MONITOR_INTERVAL_MINUTES
      : parseMonitorInterval(interval);
    if (parsedInterval === null) {
      return NextResponse.json(
        { error: "Check interval must be between 5 minutes and 24 hours" },
        { status: 400 },
      );
    }

    let validatedUrl: URL;
    try {
      ({ url: validatedUrl } = await validateMonitorUrl(url));
    } catch (error) {
      return NextResponse.json(
        {
          error: error instanceof MonitorUrlError
            ? error.message
            : "Unable to validate the monitor URL",
        },
        { status: 400 }
      )
    }

    const newMonitor = await prisma.monitor.create({
      data: {
        name: name.trim(),
        url: validatedUrl.toString(),
        interval: parsedInterval,
        userId: session.user.id,
        status: "PENDING"
      }
    })

    return NextResponse.json(
      { message: "Monitor listed successfully", monitor: newMonitor },
      { status: 201 }
    )

  } catch (error) {
    console.error("Create Monitor Error", error);
    return NextResponse.json(
      { error: "Failed to create monitor" },
      { status: 500 }
    );

  }

}
