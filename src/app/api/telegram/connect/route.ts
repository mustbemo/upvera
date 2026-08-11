import { getAppSession } from "@/lib/auth/server";
import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await getAppSession();

        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const botUsername = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME;
        const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

        if (!botUsername || !webhookSecret) {
            return NextResponse.json(
                { error: "Telegram is not configured" },
                { status: 500 }
            );
        }

        const issuedAt = Math.floor(Date.now() / 1000).toString(36);
        const valueToSign = `${session.user.id}.${issuedAt}`;
        const signature = createHmac("sha256", webhookSecret)
            .update(valueToSign)
            .digest("base64url")
            .slice(0, 20);
        const payload = `${valueToSign}.${signature}`;
        const connectLink = `https://t.me/${botUsername}?start=${payload}`;

        return NextResponse.json({ link: connectLink }, { status: 200 });
    } catch {
        return NextResponse.json(
            { error: "Failed to generate connect link" },
            { status: 500 }
        );
    }
}
