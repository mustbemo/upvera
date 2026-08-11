"use client";

import {
  Link01Icon as LinkIcon,
  Notification02Icon as Bell,
  ChartLineData01Icon as Chart,
} from "hugeicons-react";

const steps = [
  {
    number: "01",
    title: "Point Upvera at a URL",
    description: "Add a public website, API route, or health endpoint. Choose how often it should be checked.",
    icon: LinkIcon,
  },
  {
    number: "02",
    title: "Choose where alerts land",
    description: "Connect Telegram so the right person sees a failure as soon as it is confirmed.",
    icon: Bell,
  },
  {
    number: "03",
    title: "Read the full timeline",
    description: "Use response history and incident logs to see when a problem began, recovered, and repeated.",
    icon: Chart,
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#163300] py-24 text-white sm:py-28">
      <div className="absolute inset-y-0 right-0 w-1/2 signal-grid opacity-20" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#49A010]">Three clear moves</p>
            <h2 className="mt-4 max-w-md font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              From URL to useful signal in minutes.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#C6D9BD]">
              No agent to install and no SDK to maintain. If Upvera can reach the endpoint, it can start building a health record.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="grid gap-4 py-7 sm:grid-cols-[56px_1fr_1.35fr] sm:items-start sm:gap-6">
                  <span className="font-mono text-xs font-semibold text-[#49A010]">{step.number}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#254D0E] text-[#9FE870]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-sm leading-6 text-[#C6D9BD] sm:pt-2">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
