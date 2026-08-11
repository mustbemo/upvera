"use client";

import Link from "next/link";
import {
  Globe02Icon as Globe,
  Notification02Icon as Bell,
  Clock01Icon as Clock,
  ArrowRight01Icon as ArrowRight,
} from "hugeicons-react";

const primaryFeature = {
  icon: Clock,
  title: "Flexible check intervals",
  description:
    "Run checks every minute or every hour — whatever matches how critical each service is to your business.",
  bullets: ["HTTP and HTTPS", "Per-monitor timing", "Response time history"],
};

const secondaryFeatures = [
  {
    icon: Bell,
    title: "Alerts that reach you",
    description:
      "Telegram notifications fire when a check fails, so you are not stuck refreshing a dashboard.",
  },
  {
    icon: Globe,
    title: "Status pages for customers",
    description:
      "Publish a public page that shows what is up and what is not, without giving anyone dashboard access.",
  },
];

export function FeatureGrid() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#163300]">What you get</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#163300] sm:text-5xl">
              The essentials, nothing extra
            </h2>
          </div>
          <Link
            href="/features/uptime-monitoring"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#163300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-4"
          >
            Read about monitoring
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-[28px] bg-[#9FE870] p-8 lg:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/55 text-[#163300]">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em] text-[#163300]">
              {primaryFeature.title}
            </h3>
            <p className="mt-4 max-w-md text-base leading-7 text-[#163300]/80">
              {primaryFeature.description}
            </p>
            <ul className="mt-8 space-y-3 border-t border-[#163300]/10 pt-8">
              {primaryFeature.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-[#163300]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#163300]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <div className="grid gap-5">
            {secondaryFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="rounded-[28px] bg-[#F2F4F2] p-7 transition hover:bg-[#E9ECE9]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9FE870] text-[#163300]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#163300]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#5D5F5D]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#F2F4F2] px-7 py-8 sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="text-2xl font-semibold tracking-[-0.02em] text-[#163300]">
              Ready to watch your first endpoint?
            </p>
            <p className="mt-1 text-sm text-[#5D5F5D]">
              Sign up, add a URL, and your timeline starts on the next check.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#9FE870] px-6 py-3 text-sm font-semibold text-[#163300] transition hover:bg-[#8EE260] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F4F2]"
          >
            Sign up free
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeatureGrid;
