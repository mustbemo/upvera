"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth/client";
import { UpveraLogo } from "@/components/common/UpveraLogo";
import {
  DashboardSquare01Icon as Dashboard,
  Login01Icon as LogIn,
  Logout01Icon as LogOut,
  Menu01Icon as Menu,
  Cancel01Icon as Close,
} from "hugeicons-react";

const links = [
  { label: "Features", href: "/features/uptime-monitoring" },
  { label: "Status pages", href: "/features/status-pages" },
  { label: "Docs", href: "/docs" },
];

export function Navbar() {
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E4E2] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          aria-label="Upvera home"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2"
        >
          <UpveraLogo />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#5D5F5D] transition hover:text-[#163300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-4"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {status === "loading" ? (
            <div className="h-10 w-28 animate-pulse rounded-full bg-[#F2F4F2]" />
          ) : session ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-[#9FE870] px-4 py-2.5 text-xs font-semibold text-[#163300] transition hover:bg-[#8EE260] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2"
              >
                <Dashboard className="h-4 w-4" aria-hidden="true" />
                Dashboard
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-full p-2.5 text-[#5D5F5D] transition hover:bg-[#F2F4F2] hover:text-[#163300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300]"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-2 text-xs font-semibold text-[#5D5F5D] transition hover:text-[#163300]"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full bg-[#9FE870] px-4 py-2.5 text-xs font-semibold text-[#163300] transition hover:bg-[#8EE260] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Sign up free
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="rounded-full bg-[#F2F4F2] p-2 text-[#163300] md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <Close className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-[#E2E4E2] bg-white px-5 py-5 md:hidden">
          <nav className="space-y-1" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#5D5F5D] hover:bg-[#F2F4F2]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#E2E4E2] pt-4">
            {session ? (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-[#9FE870] px-4 py-3 text-center text-sm font-semibold text-[#163300]"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="rounded-full bg-[#F2F4F2] px-4 py-3 text-sm font-semibold text-[#163300]"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-[#F2F4F2] px-4 py-3 text-center text-sm font-semibold text-[#163300]"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-[#9FE870] px-4 py-3 text-center text-sm font-semibold text-[#163300]"
                >
                  Sign up free
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
