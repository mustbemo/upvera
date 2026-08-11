"use client";

import Link from "next/link";
import { UpveraLogo } from "@/components/common/UpveraLogo";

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
      ["Source on GitHub", "https://github.com/rakibutsho/uptime-tracker"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/privacy-policy"],
      ["Terms", "/terms"],
      ["Cookie settings", "/cookie-settings"],
      ["Security", "/security-sla"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E2E4E2] bg-[#F2F4F2] text-[#163300]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1.75fr]">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300]"
            >
              <UpveraLogo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#5D5F5D]">
              Lightweight uptime monitoring for teams who want clear alerts,
              honest status pages, and a record of what happened when.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#9FE870] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#163300]">
              <span className="h-2 w-2 rounded-full bg-[#163300]" aria-hidden="true" />
              All systems go
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5D5F5D]">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm text-[#163300] transition hover:text-[#5D5F5D]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#D8DAD8] pt-6 text-[11px] leading-5 text-[#5D5F5D] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Upvera. MIT licensed.</p>
          <p>
            Based on the open-source{" "}
            <a
              href="https://github.com/rakibutsho/uptime-tracker"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#163300] underline underline-offset-2 hover:text-[#5D5F5D]"
            >
              uptime-tracker
            </a>{" "}
            project.
          </p>
        </div>
      </div>
    </footer>
  );
}
