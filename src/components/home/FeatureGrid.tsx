"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useSession } from "@/lib/auth/client";
import { ArrowRight01Icon as ArrowRight } from "hugeicons-react";

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

export function FeatureGrid() {
  const { data: session } = useSession();

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[580px]">
            <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
              Built for clarity
            </p>
            <h2 className="mt-2.5 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#1D1D1F] sm:text-[52px]">
              Everything essential.
              <span className="block text-[#86868B]">Nothing in the way.</span>
            </h2>
          </div>

          <Link
            href="/features/uptime-monitoring"
            className="group inline-flex shrink-0 items-center gap-1 text-[15px] font-medium text-[#0071E3] transition-colors hover:text-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-4"
          >
            <span>Explore all features</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Apple Bento Grid */}
        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {/* Large Feature Tile 1 */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="flex flex-col justify-between rounded-[28px] bg-[#F5F5F7] p-8 sm:p-10 md:col-span-7"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                Precision intervals
              </p>
              <h3 className="mt-3 text-[28px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#1D1D1F] sm:text-[32px]">
                Checks tailored to every endpoint.
              </h3>
              <p className="mt-3.5 max-w-[440px] text-[15px] leading-[1.55] text-[#6E6E73]">
                Ping critical APIs every minute or run gentler intervals on
                secondary pages. Full HTTP/HTTPS telemetry and latency history
                included.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {[
                { label: "Interval", value: "1 min" },
                { label: "Protocols", value: "HTTP/S" },
                { label: "Retention", value: "30 days" },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                >
                  <p className="text-[11px] font-medium text-[#86868B]">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Dark Feature Tile 2 */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: APPLE_EASE }}
            className="flex flex-col justify-between rounded-[28px] bg-[#1D1D1F] p-8 text-white sm:p-10 md:col-span-5"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#86868B]">
                Instant alerts
              </p>
              <h3 className="mt-3 text-[28px] font-semibold leading-[1.14] tracking-[-0.03em] text-white sm:text-[32px]">
                Know first on Telegram.
              </h3>
              <p className="mt-3.5 text-[15px] leading-[1.55] text-[#A1A1A6]">
                Immediate outage and recovery messages delivered straight to
                your team chat — no noisy alert fatigue.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.05] px-4 py-3.5">
              <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#30D158]" />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-white">
                  All endpoints healthy
                </p>
                <p className="text-[11px] text-[#86868B]">
                  Telegram bot connected
                </p>
              </div>
            </div>
          </motion.article>

          {/* Full-width Light Feature Tile 3 */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: APPLE_EASE }}
            className="grid items-center gap-8 rounded-[28px] bg-[#F5F5F7] p-8 sm:p-10 md:col-span-12 md:grid-cols-[1.1fr_0.9fr]"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                Public status pages
              </p>
              <h3 className="mt-3 text-[28px] font-semibold leading-[1.14] tracking-[-0.03em] text-[#1D1D1F] sm:text-[34px]">
                Keep customers informed with zero effort.
              </h3>
              <p className="mt-3.5 max-w-[460px] text-[15px] leading-[1.55] text-[#6E6E73]">
                Share a clean, read-only status page that updates automatically
                as checks run — building trust without exposing your internal
                dashboard.
              </p>
              <Link
                href="/features/status-pages"
                className="group mt-6 inline-flex items-center gap-1 text-[14px] font-medium text-[#0071E3] hover:text-[#0077ED]"
              >
                <span>Learn about status pages</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="rounded-[22px] border border-black/[0.06] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-3.5">
                <span className="text-[13px] font-semibold text-[#1D1D1F]">
                  status.acme.co
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#248A3D]">
                  <span className="h-2 w-2 rounded-full bg-[#34C759]" />
                  100% Operational
                </span>
              </div>
              <div className="mt-4 space-y-2.5">
                {["Checkout API", "Web App", "Webhooks"].map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-between rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[12px]"
                  >
                    <span className="font-medium text-[#1D1D1F]">{name}</span>
                    <span className="font-mono text-[11px] text-[#6E6E73]">
                      99.99%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        </div>

        {/* Minimalist Apple Closing CTA */}
        <div className="mt-24 border-t border-black/[0.06] pt-20 text-center sm:mt-28 sm:pt-24">
          <h2 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#1D1D1F] sm:text-[52px]">
            Ready when you are.
          </h2>
          <p className="mx-auto mt-4 max-w-[460px] text-[17px] leading-[1.5] text-[#6E6E73]">
            Create a free account, paste your first URL, and start monitoring in
            under two minutes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={session ? "/dashboard" : "/register"}
              className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#0071E3] px-7 text-[15px] font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
            >
              {session ? "Go to Dashboard" : "Create free account"}
            </Link>
            <Link
              href="/docs"
              className="group inline-flex h-[48px] items-center justify-center gap-1 rounded-full px-3 text-[15px] font-medium text-[#0071E3] transition-colors hover:text-[#0077ED]"
            >
              <span>Read the docs</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeatureGrid;
