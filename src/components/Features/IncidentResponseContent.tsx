"use client";
import React from "react";
import Link from "next/link";
import { Notification01Icon as Notification, TelegramIcon, Mail01Icon as Mail, WebhookIcon, ArrowRight01Icon as ArrowRight } from "hugeicons-react";

export default function IncidentResponseContent() {
  const features = [
    {
      title: "Telegram Alerts",
      description: "Receive instant push notifications via our Telegram bot the second an incident is verified.",
      icon: TelegramIcon,
      comingSoon: false,
    },
    {
      title: "Email Escalation",
      description: "Set up tiered escalation policies. Alert the on-call engineer first, then the whole team if unacknowledged.",
      icon: Mail,
      comingSoon: true,
    },
    {
      title: "Custom Webhooks",
      description: "Trigger automated rollback scripts or custom incident management pipelines via HTTP webhooks.",
      icon: WebhookIcon,
      comingSoon: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f9f7f7] text-[#222222] overflow-hidden font-sans pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Hero */}
        <div className="text-center max-w-4xl mx-auto mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#0071E3]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F7FF] border border-[#CFE4FF] text-[#0071E3] text-xs font-mono mb-6 backdrop-blur-md">
            <Notification className="w-4 h-4" />
            Alerting
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold font-heading tracking-tight mb-6">
            Lightning Fast <span className="red-gradient-text">Incident Response</span>
          </h1>
          <p className="text-lg text-[#666666] mb-8">
            Wake up the right people at the right time. Our multi-channel alerting system ensures you never miss a critical outage.
          </p>
          
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-[#f9f7f7] font-bold text-sm transition-all shadow-xl shadow-[#0071E3]/20 group"
          >
            Configure Alerts
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-2xl glass-panel-hover group relative">
              {feature.comingSoon && (
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-[#F0F7FF] text-red-500 border border-[#CFE4FF]">
                    Coming Soon
                  </span>
                </div>
              )}
              <div className="w-12 h-12 rounded-xl bg-white border border-[#E5E5EA] flex items-center justify-center mb-6 group-hover:border-[#CFE4FF] group-hover:text-[#0071E3] transition-colors">
                <feature.icon className="w-6 h-6 text-[#666666] group-hover:text-[#0071E3]" />
              </div>
              <h3 className="text-xl font-bold text-[#222222] mb-3">{feature.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
