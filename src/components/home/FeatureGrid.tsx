"use client";

import Link from "next/link";
import {
  Globe02Icon as Globe,
  Shield01Icon as Shield,
  FlashIcon as Flash,
  ArrowRight01Icon as ArrowRight,
} from "hugeicons-react";

const features = [
  {
    icon: Flash,
    eyebrow: "Detect",
    title: "Checks that respect your pace",
    description: "Set a practical interval for each service and track availability alongside real response times.",
    accent: "bg-[#EAF6E3] text-[#163300]",
  },
  {
    icon: Shield,
    eyebrow: "Understand",
    title: "Incident history with context",
    description: "Keep a durable record of failures and recoveries so recurring patterns are easier to spot.",
    accent: "bg-[#FFF0EC] text-[#8A4B3D]",
  },
  {
    icon: Globe,
    eyebrow: "Communicate",
    title: "A status page people can trust",
    description: "Share a read-only service view that tells customers what is healthy without exposing your dashboard.",
    accent: "bg-[#E5F7EF] text-[#2F7212]",
  },
];

export default function FeatureGrid() {
  return (
    <section className="bg-[#F4F7F2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#163300]">One operational loop</p>
            <h2 className="mt-4 max-w-2xl font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#163300] sm:text-5xl">
              Detect. Understand. Communicate.
            </h2>
          </div>
          <Link href="/features/uptime-monitoring" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#163300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-4">
            Explore monitoring <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="group rounded-[1.5rem] border border-[#163300]/10 bg-white p-7 shadow-[0_8px_24px_rgba(22,51,0,.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(22,51,0,.1)]">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-8 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#657B69]">{feature.eyebrow}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold tracking-[-0.02em] text-[#163300]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#56705D]">{feature.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#163300] px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="font-heading text-2xl font-semibold tracking-[-0.02em]">Your first health check is a URL away.</p>
            <p className="mt-1 text-sm text-[#DDF5D0]">Create a workspace, add an endpoint, and let the timeline begin.</p>
          </div>
          <Link href="/register" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#294F36] transition hover:bg-[#F1F8ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#163300]">
            Start monitoring <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
