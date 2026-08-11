"use client";

import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      ["Uptime monitoring", "/features/uptime-monitoring"],
      ["API monitoring", "/features/api-monitoring"],
      ["Status pages", "/features/status-pages"],
      ["Incident response", "/features/incident-response"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Documentation", "/docs"],
      ["API reference", "/api-reference"],
      ["System status", "/status"],
      ["Upstream source", "https://github.com/rakibutsho/uptime-tracker"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Privacy", "/privacy-policy"],
      ["Terms", "/terms"],
      ["Cookie settings", "/cookie-settings"],
      ["Security", "/security-sla"],
    ],
  },
];

export const Footer = () => (
  <footer className="bg-[#163300] text-white">
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[1.25fr_1.75fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49A010]">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#163300] font-heading text-sm font-bold">U</span>
            <span className="font-heading text-xl font-semibold tracking-[-0.035em]">Upvera</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#B8CFAF]">
            A focused uptime workspace for teams that want a clear signal, a useful incident record, and an honest status page.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#9FE870]/20 bg-[#9FE870]/5 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9FE870]">
            <span className="h-2 w-2 rounded-full bg-[#9FE870]" /> Service online
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8CFAF]">{column.title}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-[#D9E6D4] transition hover:text-white">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] leading-5 text-[#B8CFAF] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Upvera. MIT licensed.</p>
        <p>
          Independent adaptation of the MIT-licensed{" "}
          <a href="https://github.com/rakibutsho/uptime-tracker" target="_blank" rel="noreferrer" className="text-[#9FE870] hover:text-white">uptime-tracker project</a>.
        </p>
      </div>
    </div>
  </footer>
);
