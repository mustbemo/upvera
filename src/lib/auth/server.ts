import { createNeonAuth } from "@neondatabase/auth/next/server";
import { prisma } from "@/lib/prisma";

const neonAuthBaseUrl =
  process.env.NEON_AUTH_BASE_URL?.trim() ||
  "https://auth-not-configured.invalid";
const neonAuthCookieSecret =
  process.env.NEON_AUTH_COOKIE_SECRET?.trim() ||
  "upvera-build-only-cookie-placeholder-000000000000";

export const auth = createNeonAuth({
  baseUrl: neonAuthBaseUrl,
  cookies: {
    // The inert fallback lets Vercel compile before its environment is added.
    // Its matching base URL is an invalid TLD, so it cannot authenticate users.
    secret: neonAuthCookieSecret,
    sessionDataTtl: 300,
  },
});

export async function getAppSession() {
  if (!process.env.NEON_AUTH_BASE_URL || !process.env.NEON_AUTH_COOKIE_SECRET) {
    return null;
  }

  const { data } = await auth.getSession();

  if (!data?.user?.email) {
    return null;
  }

  const email = data.user.email.toLowerCase();
  const appUser = await prisma.user.upsert({
    where: { email },
    create: {
      email,
      name: data.user.name,
      image: data.user.image ?? null,
      emailVerified: data.user.emailVerified ? new Date() : null,
    },
    // Profile changes are owned by Upvera after the first login, so a session
    // refresh must not overwrite them with stale identity-provider values.
    update: {},
  });

  return {
    user: {
      id: appUser.id,
      name: appUser.name,
      email: appUser.email,
      image: appUser.image,
    },
    authUser: data.user,
    session: data.session,
  };
}
