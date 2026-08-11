"use client";

import {
  Link01Icon as LinkIcon,
  Notification02Icon as Bell,
  ChartLineData01Icon as Chart,
} from "hugeicons-react";

const steps = [
  {
    title: "Paste a URL",
    description:
      "Add any public endpoint — a homepage, API route, or /health check. Choose how frequently Upvera should hit it.",
    icon: LinkIcon,
  },
  {
    title: "Pick your alert channel",
    description:
      "Hook up Telegram in a few clicks. When a check fails, the message lands where your team already talks.",
    icon: Bell,
  },
  {
    title: "Follow the incident trail",
    description:
      "Each outage and recovery is timestamped with response details, so you can tell a blip from a real regression.",
    icon: Chart,
  },
];

export function HowItWorks() {
  return (
    <section className="border-y border-[#E2E4E2] bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="text-sm font-semibold text-[#163300]">Getting started</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#163300] sm:text-5xl">
            Three steps, no install required
          </h2>
          <p className="mt-5 text-sm leading-6 text-[#5D5F5D]">
            Upvera runs from the cloud. If your service is reachable on the internet,
            you can start watching it right away.
          </p>
        </div>

        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="rounded-[28px] bg-[#F2F4F2] p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9FE870] text-[#163300]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#5D5F5D]">
                    {index + 1} of 3
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[#163300]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5D5F5D]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;
