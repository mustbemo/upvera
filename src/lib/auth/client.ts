"use client";

import { createAuthClient } from "@neondatabase/auth/next";

export const authClient = createAuthClient();

export function useSession() {
  const session = authClient.useSession();

  return {
    data: session.data
      ? {
          user: {
            id: session.data.user.id,
            name: session.data.user.name,
            email: session.data.user.email,
            image: session.data.user.image ?? null,
          },
        }
      : null,
    status: session.isPending
      ? ("loading" as const)
      : session.data
        ? ("authenticated" as const)
        : ("unauthenticated" as const),
    error: session.error,
    update: async (values?: { name?: string; image?: string | null }) => {
      if (values && (values.name !== undefined || values.image !== undefined)) {
        await authClient.updateUser(values);
      }
      await session.refetch();
    },
  };
}

export async function signOut({ callbackUrl = "/" }: { callbackUrl?: string } = {}) {
  await authClient.signOut();
  window.location.assign(callbackUrl);
}

export async function signIn(
  provider: "github",
  { callbackUrl = "/dashboard" }: { callbackUrl?: string } = {},
) {
  const { data, error } = await authClient.signIn.social({
    provider,
    callbackURL: new URL(callbackUrl, window.location.origin).toString(),
    errorCallbackURL: new URL("/login?error=oauth", window.location.origin).toString(),
  });

  if (error) {
    throw new Error(error.message || "Sign-in could not be started.");
  }

  if (data?.url) {
    window.location.assign(data.url);
  }

  return data;
}
