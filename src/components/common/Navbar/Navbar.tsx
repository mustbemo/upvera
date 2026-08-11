"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth/client";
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

function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-[#163300] font-heading text-sm font-bold text-white shadow-[0_8px_18px_rgba(22,51,0,.24)]">
        U<span className="absolute bottom-1.5 left-1 right-1 h-px bg-white/35" />
      </span>
      <span className="font-heading text-xl font-semibold tracking-[-0.035em] text-[#163300]">Upvera</span>
    </span>
  );
}

export const Navbar = () => {
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#163300]/10 bg-[#F4F7F2]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" aria-label="Upvera home" className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2">
          <Wordmark />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-[#56705D] transition hover:text-[#163300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-4">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {status === "loading" ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-[#DCE7DA]" />
          ) : session ? (
            <>
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-[#163300] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#254D0E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2">
                <Dashboard className="h-4 w-4" /> Dashboard
              </Link>
              <button onClick={() => signOut({ callbackUrl: "/" })} className="rounded-xl border border-[#163300]/10 bg-white p-2.5 text-[#56705D] transition hover:text-[#8A4B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300]" title="Sign out">
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 py-2 text-xs font-bold text-[#496552] transition hover:text-[#163300]">Sign in</Link>
              <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-[#163300] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#254D0E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2">
                <LogIn className="h-4 w-4" /> Start free
              </Link>
            </>
          )}
        </div>

        <button onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-xl border border-[#163300]/10 bg-white p-2 text-[#294F36] md:hidden" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#163300]/10 bg-white px-5 py-5 md:hidden">
          <nav className="space-y-1" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#496552] hover:bg-[#EAF3E7]">{link.label}</Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#163300]/10 pt-4">
            {session ? (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-[#163300] px-4 py-3 text-center text-sm font-bold text-white">Dashboard</Link>
                <button onClick={() => signOut({ callbackUrl: "/" })} className="rounded-xl border border-[#163300]/10 px-4 py-3 text-sm font-bold text-[#8A4B3D]">Sign out</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="rounded-xl border border-[#163300]/10 px-4 py-3 text-center text-sm font-bold text-[#496552]">Sign in</Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-[#163300] px-4 py-3 text-center text-sm font-bold text-white">Start free</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
