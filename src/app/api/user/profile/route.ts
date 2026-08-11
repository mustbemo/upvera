

import { auth, getAppSession } from "@/lib/auth/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma";
import { deleteProfileImage, uploadProfileImage } from "@/lib/storage";

// ----------------------------------------------------
// 1. GET CURRENT USER PROFILE (GET)
// ----------------------------------------------------
export async function GET() {
    try {
        const session = await getAppSession();

        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                telegramChatId: true,
                createdAt: true,
                updatedAt: true
            }
        });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }

        return NextResponse.json({ user }, { status: 200 })
    } catch (error) {
        console.error('Get Profile Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch user profile' },
            { status: 500 }
        )

    }
}

// ----------------------------------------------------
// 2. UPDATE USER PROFILE & PASSWORD (PATCH)
// ----------------------------------------------------

export async function PATCH(req: Request) {
    let uploadedImageUrl: string | null = null;

    try {
        const session = await getAppSession();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        //get user data
        const body = await req.json() as Record<string, unknown>;
        const { name, telegramChatId, image } = body;

        const existingUser = await prisma.user.findUnique({
            where: { id: session.user.id },
        })

        if (!existingUser) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });

        }

        const updateData: Prisma.UserUpdateInput = {};
        if (name !== undefined) {
            if (typeof name !== "string" || name.trim().length > 100) {
                return NextResponse.json(
                    { error: "Name must be 100 characters or fewer" },
                    { status: 400 },
                );
            }
            updateData.name = name.trim() || null;
        }
        if (telegramChatId !== undefined) {
            if (typeof telegramChatId !== "string" || telegramChatId.trim().length > 32) {
                return NextResponse.json(
                    { error: "Telegram chat ID must be 32 characters or fewer" },
                    { status: 400 },
                );
            }
            updateData.telegramChatId = telegramChatId.trim() || null;
        }

        // ------------------------------------------------
        // NEON OBJECT STORAGE IMAGE HANDLER
        // ------------------------------------------------
        if (image !== undefined && image !== null && image !== "") {
            if (typeof image !== "string") {
                return NextResponse.json(
                    { error: "Profile image must be an image or HTTPS URL" },
                    { status: 400 },
                );
            }
            if (image.startsWith('data:image/')) {
                uploadedImageUrl = await uploadProfileImage(image, session.user.id);
                updateData.image = uploadedImageUrl;
            } else {
                let parsedImageUrl: URL;
                try {
                    parsedImageUrl = new URL(image);
                } catch {
                    return NextResponse.json(
                        { error: "Profile image must be a valid URL" },
                        { status: 400 },
                    );
                }
                if (parsedImageUrl.protocol !== "https:") {
                    return NextResponse.json(
                        { error: "Profile image URL must use HTTPS" },
                        { status: 400 },
                    );
                }
                updateData.image = parsedImageUrl.toString();
            }
        }

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json(
                { error: "No fields provided for update" },
                { status: 400 }
            )
        }

        const updatedUser = await prisma.user.update({
            where: { id: session.user.id },
            data: updateData,
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                telegramChatId: true,
                updatedAt: true
            }
        });

        if (uploadedImageUrl && existingUser.image !== uploadedImageUrl) {
            await deleteProfileImage(existingUser.image).catch((error) => {
                console.error("Failed to remove previous profile image:", error);
            });
        }

        return NextResponse.json(
            {
                message: "Profile updated successfully",
                user: updatedUser
            },
            { status: 200 }
        )
    } catch (error) {
        console.error("Update Profile Error:", error);
        if (uploadedImageUrl) {
            await deleteProfileImage(uploadedImageUrl).catch(() => undefined);
        }
        const message = error instanceof Error ? error.message : "Internal server error";
        return NextResponse.json(
            { error: message },
            { status: 500 }
        );
    }
}

// ----------------------------------------------------
// 3. DELETE USER ACCOUNT (DELETE)
// ----------------------------------------------------
export async function DELETE() {
    try {
        const session = await getAppSession();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }
        // Remove the managed Neon Auth identity first. Deleting only the local
        // Prisma row would leave the login active and recreate the app profile
        // on the next authenticated request.
        const authDeletion = await auth.deleteUser();
        if (authDeletion.error) {
            console.error("Neon Auth account deletion failed:", authDeletion.error.code);
            return NextResponse.json(
                { error: "Authentication account deletion failed. Your Upvera data was not removed." },
                { status: authDeletion.error.status || 502 },
            );
        }

        const deletedUser = await prisma.user.delete({
            where: { id: session.user.id },
            select: { image: true },
        })

        await deleteProfileImage(deletedUser.image).catch((error) => {
            console.error("Failed to remove deleted account profile image:", error);
        });

        return NextResponse.json(
            { message: "User account and all associated data deleted successfully" },
            { status: 200 }
        )
    } catch (error) {
        console.error('Delete Profile Error:', error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }

}
