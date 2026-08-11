"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth/client";
import {
  Activity01Icon as Activity,
  ArrowRight01Icon as ArrowRight,
  CheckmarkCircle02Icon as Check,
} from "hugeicons-react";

const checks = [
  { name: "Core API", detail: "200 OK · 86 ms", tone: "bg-[#9FE870]" },
  { name: "Customer app", detail: "200 OK · 124 ms", tone: "bg-[#9FE870]" },
  { name: "Billing webhook", detail: "Recovered · 31s ago", tone: "bg-[#9FE870]" },
];

export default function HeroSection() {
  const { data: session } = useSession();

  return (
    <section className="signal-grid relative overflow-hidden border-b border-[#163300]/10 bg-[#F4F7F2]">
      <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#DDF5D0] blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:pb-28 lg:pt-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#163300]/20 bg-white/80 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#163300] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#49A010] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#49A010]" />
            </span>
            Monitoring from the first request
          </div>

          <h1 className="max-w-3xl font-heading text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#163300] sm:text-6xl lg:text-[5.25rem]">
            Know what broke,
            <span className="block text-[#2F7212]">before users do.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[#56705D] sm:text-lg">
            Upvera watches your websites and APIs, records every incident, and gives your team one calm place to understand service health.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={session ? "/dashboard" : "/register"}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#163300] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(22,51,0,.25)] transition hover:-translate-y-0.5 hover:bg-[#254D0E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2"
            >
              {session ? "Open your dashboard" : "Create your first monitor"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#live-preview"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#163300]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#294F36] shadow-sm transition hover:border-[#163300]/35 hover:text-[#163300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2"
            >
              <Activity className="h-4 w-4" />
              See a live workspace
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#56705D]">
            {['Free to start', 'No SDK required', 'Public status pages'].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#49A010]" /> {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:mr-0">
          <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-[#9FE870]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#163300] p-5 text-white shadow-[0_32px_70px_rgba(22,51,0,.28)] sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8CFAF]">Live signal</p>
                <p className="mt-1 font-heading text-lg font-semibold">Production workspace</p>
              </div>
              <span className="rounded-full bg-[#9FE870]/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9FE870]">
                3 of 3 online
              </span>
            </div>

            <div className="relative my-7 overflow-hidden rounded-2xl bg-[#254D0E] px-4 py-5">
              <div className="mb-3 flex items-end justify-between">
                <div>
                  <p className="text-xs text-[#B8CFAF]">Response time</p>
                  <p className="mt-1 font-mono text-2xl font-semibold">86 ms</p>
                </div>
                <p className="font-mono text-[10px] text-[#9FE870]">−12% this hour</p>
              </div>
              <svg viewBox="0 0 480 100" role="img" aria-label="Stable response time signal" className="h-24 w-full" preserveAspectRatio="none">
                <path d="M0 56 L42 56 L58 49 L72 65 L92 18 L112 78 L128 56 L176 56 L194 50 L210 61 L232 56 L276 56 L296 46 L314 66 L336 24 L354 75 L372 56 L420 56 L438 51 L452 59 L480 56" fill="none" stroke="#9FE870" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="signal-line" />
                <path d="M0 56 H480" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1" />
              </svg>
            </div>

            <div className="space-y-2.5">
              {checks.map((check) => (
                <div key={check.name} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.035] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${check.tone}`} />
                    <span className="text-sm font-semibold">{check.name}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#B8CFAF]">{check.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
