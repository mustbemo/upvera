import { prisma } from "@/lib/prisma";
import { escapeTelegramHtml, sendTelegramAlert } from "@/lib/telegram";
import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";

const CONNECTION_TTL_SECONDS = 30 * 60;

function safeEqual(left: string, right: string) {
    const leftBuffer = Buffer.from(left);
    const rightBuffer = Buffer.from(right);
    return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function getVerifiedUserId(payload: string, secret: string) {
    const [userId, issuedAtValue, signature] = payload.split(".");
    if (!userId || !issuedAtValue || !signature) return null;

    const issuedAt = Number.parseInt(issuedAtValue, 36);
    const now = Math.floor(Date.now() / 1000);
    if (!Number.isFinite(issuedAt) || issuedAt > now + 60 || now - issuedAt > CONNECTION_TTL_SECONDS) {
        return null;
    }

    const expectedSignature = createHmac("sha256", secret)
        .update(`${userId}.${issuedAtValue}`)
        .digest("base64url")
        .slice(0, 20);

    return safeEqual(signature, expectedSignature) ? userId : null;
}

export async function POST(req: Request) {
    try {
        const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
        const requestSecret = req.headers.get("x-telegram-bot-api-secret-token");

        if (!webhookSecret || !requestSecret || !safeEqual(requestSecret, webhookSecret)) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        if (body.message && body.message.text) {
            const chatId = body.message.chat.id.toString();
            const text = body.message.text;

            if (text.startsWith("/start ")) {
                const payload = text.split(" ")[1];
                const userId = payload ? getVerifiedUserId(payload, webhookSecret) : null;

                if (userId) {
                    const user = await prisma.user.update({
                        where: { id: userId },
                        data: { telegramChatId: chatId },
                    });

                    await sendTelegramAlert(
                        chatId,
                        `🎉 <b>Account Connected!</b>\n\nHello <b>${escapeTelegramHtml(user.name || "User")
                        }</b>, your Telegram account is now successfully linked to Upvera.`
                    );
                } else {
                    await sendTelegramAlert(
                        chatId,
                        "This connection link is invalid or expired. Return to Upvera and choose Connect Telegram again."
                    );
                }
            }
        }
        return NextResponse.json({ ok: true }, { status: 200 });
    } catch (error) {
        console.error("Telegram Webhook Error:", error);
        return NextResponse.json({ error: "Webhook Handler Failed" }, { status: 500 });
    }
}
