"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth/client";
import { UpveraLogo } from "@/components/common/UpveraLogo";
import {
  Logout01Icon as LogOut,
  Menu01Icon as Menu,
  Cancel01Icon as Close,
} from "hugeicons-react";

const links = [
  { label: "Overview", href: "/#product" },
  { label: "Features", href: "/features/uptime-monitoring" },
  { label: "Status Pages", href: "/features/status-pages" },
  { label: "Docs", href: "/docs" },
];

export function Navbar() {
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="apple-surface apple-nav-glass sticky top-0 z-50 w-full border-b border-black/[0.06]">
      <div className="mx-auto flex h-[52px] max-w-[1024px] items-center justify-between px-5 sm:px-6">
        <Link
          href="/"
          aria-label="Upvera home"
          className="inline-flex items-center rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
        >
          <UpveraLogo size="sm" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[12px] font-normal tracking-[-0.01em] text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-4"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {status === "loading" ? (
            <div className="h-7 w-24 animate-pulse rounded-full bg-black/[0.05]" />
          ) : session ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex h-7 items-center rounded-full bg-[#0071E3] px-3.5 text-[12px] font-medium text-white transition-colors duration-200 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
              >
                Dashboard
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-full p-1.5 text-[#6E6E73] transition-colors hover:bg-black/[0.05] hover:text-[#1D1D1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-[12px] font-normal text-[#1D1D1F]/80 transition-colors hover:text-[#1D1D1F]"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex h-7 items-center rounded-full bg-[#0071E3] px-3.5 text-[12px] font-medium text-white transition-colors duration-200 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-black/[0.05] md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <Close className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-black/[0.06] bg-white/95 px-6 py-6 backdrop-blur-2xl md:hidden">
          <nav className="space-y-1" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-3 text-[17px] font-medium tracking-[-0.015em] text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 border-t border-black/[0.06] pt-5">
            {session ? (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-[#0071E3] px-4 py-2.5 text-center text-[14px] font-medium text-white"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="rounded-full bg-[#F5F5F7] px-4 py-2.5 text-[14px] font-medium text-[#1D1D1F]"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-[#F5F5F7] px-4 py-2.5 text-center text-[14px] font-medium text-[#1D1D1F]"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-[#0071E3] px-4 py-2.5 text-center text-[14px] font-medium text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
