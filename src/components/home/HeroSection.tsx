"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth/client";
import { ArrowRight01Icon as ArrowRight } from "hugeicons-react";

const highlights = [
  "Setup in under two minutes",
  "Telegram alerts included",
  "Shareable status pages",
];

const monitors = [
  { name: "Checkout API", detail: "200 OK · 92 ms" },
  { name: "Marketing site", detail: "200 OK · 118 ms" },
  { name: "Webhook handler", detail: "Recovered · 28s ago" },
];

function HeroLiveGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:mx-0 lg:ml-auto">
      <div
        aria-hidden="true"
        className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-[#9FE870]"
      />

      <div className="relative overflow-hidden rounded-[2rem] bg-[#163300] p-6 text-white shadow-[0_28px_70px_rgba(22,51,0,0.24)] sm:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9FE870]">
              Live workspace
            </p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.02em]">
              Production
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#9FE870]/15 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9FE870]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9FE870] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9FE870]" />
            </span>
            3 of 3 online
          </span>
        </div>

        <div className="relative my-6 overflow-hidden rounded-2xl border border-[#9FE870]/10 bg-[#9FE870]/[0.07] px-4 py-5">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <p className="text-xs text-white/55">Response time</p>
              <p className="mt-1 font-mono text-3xl font-semibold tracking-[-0.03em]">
                94 ms
              </p>
            </div>
            <p className="font-mono text-[10px] font-medium text-[#9FE870]">
              −12% this hour
            </p>
          </div>
          <svg
            viewBox="0 0 480 100"
            role="img"
            aria-label="Response time trend over the last hour"
            className="h-24 w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9FE870" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#9FE870" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 56 L42 56 L58 49 L72 65 L92 18 L112 78 L128 56 L176 56 L194 50 L210 61 L232 56 L276 56 L296 46 L314 66 L336 24 L354 75 L372 56 L420 56 L438 51 L452 59 L480 56 L480 100 L0 100 Z"
              fill="url(#hero-chart-fill)"
            />
            <path
              d="M0 56 L42 56 L58 49 L72 65 L92 18 L112 78 L128 56 L176 56 L194 50 L210 61 L232 56 L276 56 L296 46 L314 66 L336 24 L354 75 L372 56 L420 56 L438 51 L452 59 L480 56"
              fill="none"
              stroke="#9FE870"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="signal-line"
            />
            <path
              d="M0 56 H480"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          </svg>
        </div>

        <ul className="space-y-2">
          {monitors.map((monitor) => (
            <li
              key={monitor.name}
              className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.04] px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 rounded-full bg-[#9FE870]"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold">{monitor.name}</span>
              </div>
              <span className="font-mono text-[10px] text-white/50">
                {monitor.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute -right-2 top-10 rounded-2xl border border-[#E2E4E2] bg-white px-4 py-3 shadow-[0_16px_40px_rgba(22,51,0,0.12)] sm:-right-6">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5D5F5D]">
          Uptime
        </p>
        <p className="mt-0.5 text-xl font-semibold tracking-[-0.03em] text-[#163300]">
          99.98%
        </p>
      </div>
    </div>
  );
}

export function HeroSection() {
  const { data: session } = useSession();

  return (
    <section className="relative overflow-hidden border-b border-[#E2E4E2] bg-white">
      <div
        aria-hidden="true"
        className="signal-grid pointer-events-none absolute inset-0 opacity-[0.35]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:gap-12 xl:gap-16">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#163300]">
              Uptime monitoring
            </p>

            <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.045em] text-[#163300] sm:text-[3.25rem] lg:text-[3.5rem]">
              Know when your services go down.
            </h1>

            <p className="mt-5 text-[17px] leading-7 text-[#5D5F5D]">
              Upvera watches your websites and APIs, logs every incident, and
              pings your team on Telegram — so you can fix issues before customers
              notice.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={session ? "/dashboard" : "/register"}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9FE870] px-6 text-[15px] font-semibold text-[#163300] transition hover:bg-[#8EE260] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2"
              >
                {session ? "Go to dashboard" : "Create free account"}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="#product"
                className="inline-flex h-12 items-center justify-center rounded-full px-2 text-[15px] font-semibold text-[#163300] underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2"
              >
                See the product
              </Link>
            </div>

            <p className="mt-8 text-sm leading-6 text-[#5D5F5D]">
              {highlights.join(" · ")}
            </p>
          </div>

          <HeroLiveGraphic />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
