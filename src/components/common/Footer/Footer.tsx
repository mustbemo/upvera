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
      ["Privacy Policy", "/privacy-policy"],
      ["Terms of Use", "/terms"],
      ["Cookie Settings", "/cookie-settings"],
      ["Security & SLA", "/security-sla"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="apple-surface border-t border-black/[0.06] bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="mx-auto max-w-[1024px] px-5 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-10 pb-10 lg:grid-cols-[1.2fr_1.8fr]">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            >
              <UpveraLogo size="sm" />
            </Link>
            <p className="mt-4 max-w-xs text-[12px] leading-[1.6] text-[#6E6E73]">
              Lightweight uptime monitoring for teams who want clear alerts,
              honest status pages, and a precise record of every incident.
            </p>
            <Link
              href="/status"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3 py-1 text-[11px] font-medium text-[#1D1D1F] transition-colors hover:border-black/[0.12]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34C759] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34C759]" />
              </span>
              All Systems Operational
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[12px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                  {column.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {column.links.map(([label, href]) => {
                    const isExternal = href.startsWith("http");
                    return (
                      <li key={label}>
                        {isExternal ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[12px] text-[#424245] transition-colors hover:text-[#1D1D1F] hover:underline"
                          >
                            {label}
                          </a>
                        ) : (
                          <Link
                            href={href}
                            className="text-[12px] text-[#424245] transition-colors hover:text-[#1D1D1F] hover:underline"
                          >
                            {label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-black/[0.08] pt-5 text-[12px] text-[#6E6E73] sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © {new Date().getFullYear()} Upvera. MIT licensed.</p>
          <p>
            Based on the open-source{" "}
            <a
              href="https://github.com/rakibutsho/uptime-tracker"
              target="_blank"
              rel="noreferrer"
              className="text-[#424245] underline underline-offset-2 transition-colors hover:text-[#1D1D1F]"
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
