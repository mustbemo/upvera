"use client";

import { motion } from "motion/react";

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    step: "01",
    title: "Paste a URL.",
    description:
      "Add any public website, API route, or health check endpoint. Pick an interval that fits how critical it is.",
    visual: (
      <div className="mt-8 rounded-2xl border border-white/[0.08] bg-black/50 p-3.5">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.06] px-3.5 py-2.5">
          <span className="truncate font-mono text-[12px] text-[#F5F5F7]">
            https://api.acme.co/health
          </span>
          <span className="shrink-0 rounded-full bg-[#0071E3] px-2.5 py-0.5 text-[10px] font-medium text-white">
            1 min
          </span>
        </div>
      </div>
    ),
  },
  {
    step: "02",
    title: "Connect Telegram.",
    description:
      "Link your channel in seconds. When a check fails or recovers, the alert lands right where your team talks.",
    visual: (
      <div className="mt-8 rounded-2xl border border-white/[0.08] bg-black/50 p-3.5">
        <div className="flex items-center justify-between text-[10px] text-[#86868B]">
          <span className="font-medium text-[#F5F5F7]">Upvera Bot</span>
          <span>now</span>
        </div>
        <p className="mt-1.5 text-[12px] leading-[1.45] text-[#D1D1D6]">
          <span className="font-medium text-[#FF453A]">Down</span> · Checkout
          API returned 503.
        </p>
      </div>
    ),
  },
  {
    step: "03",
    title: "Follow the timeline.",
    description:
      "Every outage and recovery is timestamped with exact latency and status codes, so you never guess what happened.",
    visual: (
      <div className="mt-8 space-y-2 rounded-2xl border border-white/[0.08] bg-black/50 p-3.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-2 text-[#F5F5F7]">
            <span className="h-2 w-2 rounded-full bg-[#30D158]" />
            Recovered
          </span>
          <span className="font-mono text-[#86868B]">09:41:28</span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-2 text-[#A1A1A6]">
            <span className="h-2 w-2 rounded-full bg-[#FF453A]" />
            Timeout detected
          </span>
          <span className="font-mono text-[#86868B]">09:41:00</span>
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="bg-black py-24 text-[#F5F5F7] sm:py-32">
      <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#86868B]">
            How it works
          </p>
          <h2 className="mt-2.5 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[52px]">
            Three steps. Zero install.
          </h2>
          <p className="mt-5 text-[17px] leading-[1.5] tracking-[-0.01em] text-[#86868B] sm:text-[19px]">
            Upvera runs completely from the cloud. If your service is reachable
            on the internet, you can start watching it in under two minutes.
          </p>
        </div>

        <ol className="mt-16 grid gap-5 md:grid-cols-3">
          {steps.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: APPLE_EASE,
              }}
              className="flex flex-col justify-between rounded-[28px] border border-white/[0.08] bg-[#161617] p-7 sm:p-8"
            >
              <div>
                <span className="font-mono text-[12px] font-medium text-[#86868B]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#A1A1A6]">
                  {item.description}
                </p>
              </div>
              {item.visual}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;
