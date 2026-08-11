import { prisma } from "@/lib/prisma";
import { getAppSession } from "@/lib/auth/server";
import { NextResponse } from "next/server";
import { parseMonitorInterval } from "@/lib/monitor-config";
import { MonitorUrlError, validateMonitorUrl } from "@/lib/monitor-url";


interface RouteParams {
    params: Promise<{ id: string }>
}

interface MonitorPatch {
    name?: string;
    url?: string;
    interval?: string | number;
    isActive?: boolean;
}

type MonitorUpdate = Omit<MonitorPatch, "interval"> & { interval?: number };

// ----------------------------------------------------
// 1. GET SINGLE MONITOR DETAILS (GET)
// ----------------------------------------------------

export async function GET(req: Request, { params }: RouteParams) {
    try {
        const session = await getAppSession();
        const { id } = await params;

        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const monitorId = parseInt(id, 10);
        if (isNaN(monitorId)) {
            return NextResponse.json({ error: "Invalid monitor ID" }, { status: 400 });
        }

        const monitor = await prisma.monitor.findUnique({
            where: { id: monitorId, userId: session.user.id }
        });

        if (!monitor) {
            return NextResponse.json({ error: "Monitor not found" }, { status: 404 })
        }

        return NextResponse.json({ monitor }, { status: 200 })
    } catch (error) {
        console.error("Get Single Monitor Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch monitor" },
            { status: 500 }
        )
    }
}

// ----------------------------------------------------
// 2. UPDATE MONITOR (PATCH)
// ----------------------------------------------------

export async function PATCH(req: Request, { params }: RouteParams) {
    try {
        const session = await getAppSession();
        const { id } = await params;

        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const monitorId = parseInt(id, 10);
        if (isNaN(monitorId)) {
            return NextResponse.json({ error: "Invalid monitor ID" }, { status: 400 });
        }

        let body: MonitorPatch = {};
        try {
            body = await req.json() as MonitorPatch;
        } catch {
            // Ignore JSON parse error if body is empty (manual ping)
        }
        
        const { name, url, interval, isActive } = body;

        //check if the monitor exists and belong to the user
        const existingMonitor = await prisma.monitor.findFirst({
            where: { id: monitorId, userId: session.user.id },
        })

        if (!existingMonitor) {
            return NextResponse.json({ error: "Monitor not found" }, { status: 404 })
        }

        const updateData: MonitorUpdate = {};

        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
                return NextResponse.json({ error: "Enter a monitor name up to 100 characters" }, { status: 400 });
            }
            updateData.name = name.trim();
        }
        if (url !== undefined) {
            if (typeof url !== "string" || !url.trim() || url.trim().length > 2048) {
                return NextResponse.json({ error: "Enter a valid monitor URL" }, { status: 400 });
            }
            try {
                const validatedUrl = await validateMonitorUrl(url);
                updateData.url = validatedUrl.url.toString();
            } catch (error) {
                return NextResponse.json(
                    { error: error instanceof MonitorUrlError ? error.message : "Unable to validate the monitor URL" },
                    { status: 400 },
                );
            }
        }
        if (interval !== undefined) {
            const parsedInterval = parseMonitorInterval(interval);
            if (parsedInterval === null) {
                return NextResponse.json(
                    { error: "Check interval must be between 5 minutes and 24 hours" },
                    { status: 400 },
                );
            }
            updateData.interval = parsedInterval;
        }
        if (isActive !== undefined) updateData.isActive = Boolean(isActive);

        const updatedMonitor = await prisma.monitor.update({
            where: { id: monitorId },
            data: updateData,
        });

        return NextResponse.json(
            { message: "Monitor updated successfully", monitor: updatedMonitor },
            { status: 200 }
        );
    } catch (error) {
        console.error("Update Monitor Error:", error);
        return NextResponse.json(
            { error: "Failed to update monitor" },
            { status: 500 }
        )

    }
}


// ----------------------------------------------------
// 3. DELETE MONITOR (DELETE)
// ----------------------------------------------------

export async function DELETE(req: Request, { params }: RouteParams) {
    try {
        const session = await getAppSession();
        const { id } = await params;

        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const monitorId = parseInt(id, 10);
        if (isNaN(monitorId)) {
            return NextResponse.json({ error: "Invalid monitor ID" }, { status: 400 });
        }

        const existingMonitor = await prisma.monitor.findFirst({
            where: { id: monitorId, userId: session.user.id },
        });

        if (!existingMonitor) {
            return NextResponse.json({ error: 'Monitor not found' }, { status: 404 });
        }

        await prisma.monitor.delete({
            where: { id: monitorId },
        });

        return NextResponse.json(
            { message: 'Monitor deleted successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Delete Monitor Error:', error);
        return NextResponse.json(
            { error: 'Failed to delete monitor' },
            { status: 500 }
        );
    }
}
