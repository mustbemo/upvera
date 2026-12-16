"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useSession } from "@/lib/auth/client";
import { ArrowRight01Icon as ArrowRight } from "hugeicons-react";

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const liveServices = [
  { name: "Checkout API", region: "us-east", status: "200 OK", latency: "92 ms" },
  { name: "Marketing Site", region: "global", status: "200 OK", latency: "118 ms" },
  { name: "Webhook Handler", region: "eu-west", status: "200 OK", latency: "74 ms" },
];

const uptimeBars = [
  100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 99,
  100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100,
];

function HeroProductStage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.22, ease: APPLE_EASE }}
      className="relative mx-auto mt-14 w-full max-w-[960px] sm:mt-16"
    >
      {/* Subtle studio ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-10 bottom-0 -z-10 rounded-[48px] bg-gradient-to-b from-[#0071E3]/[0.07] via-[#0071E3]/[0.02] to-transparent blur-3xl"
      />

      {/* Precision light Apple display frame */}
      <div className="overflow-hidden rounded-[28px] border border-black/[0.08] bg-white text-[#1D1D1F] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.05)] sm:rounded-[34px]">
        {/* Subtle top chrome bar */}
        <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FBFBFD] px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full bg-[#FF5F56] ring-1 ring-inset ring-black/10"
              aria-hidden="true"
            />
            <span
              className="h-3 w-3 rounded-full bg-[#FFBD2E] ring-1 ring-inset ring-black/10"
              aria-hidden="true"
            />
            <span
              className="h-3 w-3 rounded-full bg-[#27C93F] ring-1 ring-inset ring-black/10"
              aria-hidden="true"
            />
          </div>
          <span className="text-[12px] font-medium tracking-[-0.01em] text-[#6E6E73]">
            Upvera — Production
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#34C759]/12 px-2.5 py-1 text-[11px] font-medium text-[#248A3D]">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34C759] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#34C759]" />
            </span>
            Operational
          </span>
        </div>

        {/* Main telemetry stage */}
        <div className="grid gap-6 bg-white p-6 sm:p-8 lg:grid-cols-[1.25fr_0.95fr] lg:gap-8 lg:p-10">
          {/* Left: Response Curve */}
          <div className="flex flex-col justify-between rounded-[22px] border border-black/[0.05] bg-[#F5F5F7] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium text-[#6E6E73]">
                  Global response time
                </p>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="text-[40px] font-semibold leading-none tracking-[-0.04em] text-[#1D1D1F] sm:text-[48px]">
                    94
                  </span>
                  <span className="text-[17px] font-medium text-[#6E6E73]">
                    ms
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center rounded-full bg-[#0071E3]/10 px-2.5 py-1 text-[11px] font-medium text-[#0071E3]">
                  99.98% uptime
                </span>
                <p className="mt-1.5 text-[11px] text-[#6E6E73]">
                  Last 30 days
                </p>
              </div>
            </div>

            <div className="my-6">
              <svg
                viewBox="0 0 480 110"
                role="img"
                aria-label="Response time curve over the last hour"
                className="h-28 w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="apple-hero-fill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#0071E3" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#0071E3" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="28"
                  x2="480"
                  y2="28"
                  stroke="rgba(0,0,0,0.05)"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="62"
                  x2="480"
                  y2="62"
                  stroke="rgba(0,0,0,0.05)"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="96"
                  x2="480"
                  y2="96"
                  stroke="rgba(0,0,0,0.05)"
                  strokeWidth="1"
                />
                <path
                  d="M0 68 C40 66, 65 52, 105 58 C145 64, 175 34, 215 44 C255 54, 285 48, 325 36 C365 24, 415 46, 480 40 L480 110 L0 110 Z"
                  fill="url(#apple-hero-fill)"
                />
                <path
                  d="M0 68 C40 66, 65 52, 105 58 C145 64, 175 34, 215 44 C255 54, 285 48, 325 36 C365 24, 415 46, 480 40"
                  fill="none"
                  stroke="#0071E3"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* 30-day uptime bar strip */}
            <div>
              <div className="mb-2 flex items-center justify-between text-[11px] text-[#6E6E73]">
                <span>30 days ago</span>
                <span>Today</span>
              </div>
              <div
                className="grid grid-cols-30 gap-[3px]"
                aria-label="30-day uptime history"
              >
                {uptimeBars.map((val, idx) => (
                  <span
                    key={idx}
                    className={`h-5 rounded-[3px] transition-opacity hover:opacity-80 ${
                      val === 100 ? "bg-[#34C759]" : "bg-[#FFCC00]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Endpoint List + Telegram Alert */}
          <div className="flex flex-col justify-between gap-4">
            <div className="rounded-[22px] border border-black/[0.05] bg-[#F5F5F7] p-5">
              <div className="mb-3.5 flex items-center justify-between">
                <p className="text-[12px] font-medium text-[#6E6E73]">
                  Monitored endpoints
                </p>
                <span className="text-[11px] font-medium text-[#6E6E73]">
                  3 of 3 up
                </span>
              </div>
              <ul className="space-y-2.5">
                {liveServices.map((service) => (
                  <li
                    key={service.name}
                    className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-2 w-2 rounded-full bg-[#34C759]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                          {service.name}
                        </p>
                        <p className="text-[11px] text-[#6E6E73]">
                          {service.region} · {service.status}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[12px] font-medium text-[#424245]">
                      {service.latency}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Apple-style notification card */}
            <div className="rounded-[22px] border border-[#0071E3]/[0.12] bg-[#F0F7FF] px-5 py-4">
              <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                <span className="font-semibold text-[#0071E3]">
                  Telegram Alert
                </span>
                <span>Just now</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.45] text-[#1D1D1F]">
                <span className="font-semibold text-[#248A3D]">Recovered</span>{" "}
                — Webhook Handler is back online after 28s.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  const { data: session } = useSession();

  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-16 sm:pb-32 sm:pt-24 lg:pt-28">
      <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
        <div className="mx-auto max-w-[780px] text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="text-[14px] font-semibold tracking-[-0.01em] text-[#0071E3] sm:text-[15px]"
          >
            Upvera
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: APPLE_EASE }}
            className="mt-3 text-[44px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#1D1D1F] sm:text-[64px] lg:text-[76px]"
          >
            Uptime, refined.
            <span className="block text-[#86868B]">
              Always in the know.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: APPLE_EASE }}
            className="mx-auto mt-6 max-w-[600px] text-[18px] font-normal leading-[1.47] tracking-[-0.015em] text-[#6E6E73] sm:text-[21px]"
          >
            Monitor websites and APIs, receive instant Telegram alerts, and
            share calm, transparent status pages — all from one quiet workspace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: APPLE_EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
          >
            <Link
              href={session ? "/dashboard" : "/register"}
              className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#0071E3] px-7 text-[15px] font-medium tracking-[-0.01em] text-white transition-all duration-200 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
            >
              {session ? "Open Dashboard" : "Get started free"}
            </Link>
            <Link
              href="#product"
              className="group inline-flex h-[48px] items-center justify-center gap-1 rounded-full px-3 text-[15px] font-medium tracking-[-0.01em] text-[#0071E3] transition-colors hover:text-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
            >
              <span>See how it works</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>

        <HeroProductStage />
      </div>
    </section>
  );
}

export default HeroSection;
