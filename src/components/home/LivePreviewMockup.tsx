"use client";

import { UpveraLogo } from "@/components/common/UpveraLogo";

const monitors = [
  {
    name: "Checkout API",
    url: "api.acme.co/health",
    uptime: "99.97%",
    latency: "92 ms",
    bars: [58, 44, 52, 38, 64, 48, 43, 54, 40, 46],
  },
  {
    name: "Marketing site",
    url: "www.acme.co",
    uptime: "99.99%",
    latency: "118 ms",
    bars: [46, 52, 42, 62, 68, 56, 49, 64, 53, 60],
  },
  {
    name: "Webhook handler",
    url: "hooks.acme.co/ping",
    uptime: "100%",
    latency: "74 ms",
    bars: [33, 38, 30, 43, 37, 35, 40, 32, 36, 34],
  },
];

const stats = [
  { label: "Active monitors", value: "3", detail: "All passing checks" },
  { label: "Avg response", value: "94 ms", detail: "Across all services" },
  { label: "Last 30 days", value: "99.98%", detail: "Combined uptime" },
];

export function LivePreviewMockup() {
  return (
    <section id="product" className="bg-[#F2F4F2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#163300]">Product preview</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#163300] sm:text-5xl">
            A calm view when things get noisy
          </h2>
          <p className="mt-5 text-base leading-7 text-[#5D5F5D]">
            The same overview you use day to day — current status, recent latency,
            and a clear list of every endpoint you are watching.
          </p>
        </div>

        <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_rgba(22,51,0,0.06)]">
          <div className="flex items-center gap-2 border-b border-[#E2E4E2] px-5 py-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E45845]/60" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#9FE870]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#163300]/30" aria-hidden="true" />
            <span className="ml-3 text-xs text-[#5D5F5D]">app.upvera.dev/dashboard</span>
          </div>

          <div className="border-b border-[#E2E4E2] px-5 py-5 sm:px-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <UpveraLogo size="sm" />
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#EAF6E3] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#163300]">
                <span className="h-2 w-2 rounded-full bg-[#163300]" aria-hidden="true" />
                No open incidents
              </span>
            </div>
          </div>

          <div className="grid gap-px bg-[#E2E4E2] sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#F2F4F2] px-6 py-7">
                <p className="text-sm text-[#5D5F5D]">{stat.label}</p>
                <p className="mt-2 text-[32px] font-semibold leading-none tracking-[-0.04em] text-[#163300]">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium text-[#163300]">{stat.detail}</p>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-7">
            <div className="overflow-hidden rounded-[24px] bg-[#F2F4F2]">
              <div className="hidden grid-cols-[1.4fr_0.6fr_0.7fr_0.7fr] border-b border-[#D8DAD8] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5D5F5D] sm:grid">
                <span>Endpoint</span>
                <span>State</span>
                <span>Last hour</span>
                <span className="text-right">Latency</span>
              </div>
              <ul className="divide-y divide-[#D8DAD8]">
                {monitors.map((monitor) => (
                  <li
                    key={monitor.name}
                    className="grid gap-4 px-5 py-5 sm:grid-cols-[1.4fr_0.6fr_0.7fr_0.7fr] sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#163300]">
                        {monitor.name}
                      </p>
                      <p className="mt-1 truncate font-mono text-[11px] text-[#5D5F5D]">
                        {monitor.url}
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#9FE870] px-2.5 py-1 text-[10px] font-semibold uppercase text-[#163300]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#163300]" aria-hidden="true" />
                      Up
                    </span>
                    <div
                      className="flex h-8 items-end gap-1"
                      aria-label={`${monitor.name} response trend`}
                    >
                      {monitor.bars.map((height, index) => (
                        <span
                          key={index}
                          className="w-1.5 rounded-full bg-[#9FE870]"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex items-baseline justify-between gap-3 sm:block sm:text-right">
                      <span className="font-mono text-xs text-[#5D5F5D] sm:hidden">
                        {monitor.uptime}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#163300]">
                        {monitor.latency}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LivePreviewMockup;
