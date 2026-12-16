"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type TabId = "overview" | "incidents" | "status";

const tabs: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "incidents", label: "Incidents" },
  { id: "status", label: "Status Page" },
];

const monitors = [
  {
    name: "Checkout API",
    url: "api.acme.co/health",
    uptime: "99.97%",
    latency: "92 ms",
    bars: [58, 44, 52, 38, 64, 48, 43, 54, 40, 46, 50, 42],
  },
  {
    name: "Marketing Site",
    url: "www.acme.co",
    uptime: "99.99%",
    latency: "118 ms",
    bars: [46, 52, 42, 62, 68, 56, 49, 64, 53, 60, 48, 55],
  },
  {
    name: "Webhook Handler",
    url: "hooks.acme.co/ping",
    uptime: "100%",
    latency: "74 ms",
    bars: [33, 38, 30, 43, 37, 35, 40, 32, 36, 34, 38, 31],
  },
];

const stats = [
  { label: "Active monitors", value: "3", detail: "All passing checks" },
  { label: "Avg response", value: "94 ms", detail: "12% faster this hour" },
  { label: "30-day uptime", value: "99.98%", detail: "Combined availability" },
];

const incidents = [
  {
    title: "Webhook Handler — Elevated timeout",
    time: "Today, 09:41 UTC",
    duration: "28s",
    status: "Resolved",
    note: "Automatic retry succeeded on next probe. Telegram recovery sent.",
  },
  {
    title: "Checkout API — TLS handshake spike",
    time: "4 days ago, 14:12 UTC",
    duration: "1m 14s",
    status: "Resolved",
    note: "Latency peaked at 640 ms before normalizing to 92 ms.",
  },
];

const statusServices = [
  { name: "Core API", uptime: "99.99%" },
  { name: "Web Application", uptime: "100.0%" },
  { name: "Webhook Delivery", uptime: "99.98%" },
  { name: "Authentication", uptime: "100.0%" },
];

export function LivePreviewMockup() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <section
      id="product"
      className="bg-[#F5F5F7] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
            Workspace
          </p>
          <h2 className="mt-2.5 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#1D1D1F] sm:text-[52px]">
            A calm view when things get noisy.
          </h2>
          <p className="mt-5 text-[17px] leading-[1.5] tracking-[-0.01em] text-[#6E6E73] sm:text-[19px]">
            Current status, recent latency, and every incident in one place —
            designed to stay out of your way until you need it.
          </p>
        </div>

        {/* Apple-style Segmented Control */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Product preview views"
            className="inline-flex items-center rounded-full bg-black/[0.06] p-1"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-full px-5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                    isActive
                      ? "text-[#1D1D1F]"
                      : "text-[#6E6E73] hover:text-[#1D1D1F]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="preview-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* macOS Window Frame */}
        <div className="mt-8 overflow-hidden rounded-[26px] border border-black/[0.07] bg-white shadow-[0_24px_70px_-16px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.03)] sm:rounded-[30px]">
          {/* macOS Titlebar */}
          <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FBFBFD] px-5 py-3.5 sm:px-6">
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

            <div className="rounded-lg bg-black/[0.04] px-3.5 py-1 text-[12px] font-normal text-[#6E6E73]">
              {activeTab === "overview" && "app.upvera.dev/dashboard"}
              {activeTab === "incidents" && "app.upvera.dev/incidents"}
              {activeTab === "status" && "status.acme.co"}
            </div>

            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-[#34C759] sm:inline-flex">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#34C759]"
                aria-hidden="true"
              />
              Live
            </span>
          </div>

          {/* Animated Tab Body */}
          <div className="min-h-[400px] p-5 sm:p-8">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="grid gap-4 sm:grid-cols-3">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-[20px] bg-[#F5F5F7] px-5 py-5"
                      >
                        <p className="text-[12px] font-medium text-[#6E6E73]">
                          {stat.label}
                        </p>
                        <p className="mt-2 text-[32px] font-semibold leading-none tracking-[-0.035em] text-[#1D1D1F]">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-[12px] text-[#6E6E73]">
                          {stat.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 overflow-hidden rounded-[20px] border border-black/[0.06] bg-white">
                    <div className="hidden grid-cols-[1.5fr_0.6fr_0.8fr_0.6fr] border-b border-black/[0.06] bg-[#FBFBFD] px-5 py-3 text-[11px] font-medium text-[#6E6E73] sm:grid">
                      <span>Endpoint</span>
                      <span>Status</span>
                      <span>Last hour</span>
                      <span className="text-right">Latency</span>
                    </div>
                    <ul className="divide-y divide-black/[0.06]">
                      {monitors.map((monitor) => (
                        <li
                          key={monitor.name}
                          className="grid gap-3 px-5 py-4 transition-colors hover:bg-[#F5F5F7]/60 sm:grid-cols-[1.5fr_0.6fr_0.8fr_0.6fr] sm:items-center"
                        >
                          <div>
                            <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                              {monitor.name}
                            </p>
                            <p className="mt-0.5 truncate font-mono text-[11px] text-[#86868B]">
                              {monitor.url}
                            </p>
                          </div>
                          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#34C759]/12 px-2.5 py-1 text-[11px] font-medium text-[#248A3D]">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#34C759]"
                              aria-hidden="true"
                            />
                            Up
                          </span>
                          <div
                            className="flex h-7 items-end gap-[3px]"
                            aria-label={`${monitor.name} response trend`}
                          >
                            {monitor.bars.map((height, index) => (
                              <span
                                key={index}
                                className="w-1.5 rounded-full bg-[#0071E3]/80"
                                style={{ height: `${height}%` }}
                              />
                            ))}
                          </div>
                          <div className="flex items-baseline justify-between gap-3 sm:block sm:text-right">
                            <span className="font-mono text-[11px] text-[#86868B] sm:hidden">
                              {monitor.uptime}
                            </span>
                            <span className="font-mono text-[13px] font-medium text-[#1D1D1F]">
                              {monitor.latency}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "incidents" && (
                <motion.div
                  key="incidents"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col justify-between gap-2 rounded-[20px] bg-[#F5F5F7] px-5 py-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[14px] font-semibold text-[#1D1D1F]">
                        No active incidents
                      </p>
                      <p className="text-[12px] text-[#6E6E73]">
                        Every check across your workspace is passing normally.
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#34C759]/12 px-3 py-1 text-[12px] font-medium text-[#248A3D]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#34C759]"
                        aria-hidden="true"
                      />
                      All clear
                    </span>
                  </div>

                  <div className="space-y-3">
                    {incidents.map((inc) => (
                      <div
                        key={inc.title}
                        className="rounded-[20px] border border-black/[0.06] bg-white p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                            {inc.title}
                          </h3>
                          <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#424245]">
                            {inc.status} · {inc.duration}
                          </span>
                        </div>
                        <p className="mt-2 text-[13px] leading-[1.5] text-[#6E6E73]">
                          {inc.note}
                        </p>
                        <p className="mt-3 text-[11px] font-medium text-[#86868B]">
                          {inc.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "status" && (
                <motion.div
                  key="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="mx-auto max-w-[680px]"
                >
                  <div className="rounded-[22px] bg-[#34C759]/[0.09] px-6 py-5 text-center">
                    <div className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#1D1D1F]">
                      <span
                        className="h-2.5 w-2.5 rounded-full bg-[#34C759]"
                        aria-hidden="true"
                      />
                      All Systems Operational
                    </div>
                    <p className="mt-1 text-[12px] text-[#6E6E73]">
                      Updated moments ago · Public customer status page
                    </p>
                  </div>

                  <div className="mt-5 divide-y divide-black/[0.06] overflow-hidden rounded-[22px] border border-black/[0.06] bg-white">
                    {statusServices.map((svc) => (
                      <div
                        key={svc.name}
                        className="flex items-center justify-between px-5 py-4"
                      >
                        <div>
                          <p className="text-[14px] font-medium text-[#1D1D1F]">
                            {svc.name}
                          </p>
                          <p className="text-[11px] text-[#86868B]">
                            90-day uptime: {svc.uptime}
                          </p>
                        </div>
                        <span className="text-[12px] font-medium text-[#248A3D]">
                          Operational
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LivePreviewMockup;
