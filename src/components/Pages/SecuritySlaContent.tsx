"use client";
import React from 'react';
import { Shield01Icon as Shield, ServerStack01Icon as Server, LockKeyIcon as Lock } from "hugeicons-react";

export default function SecuritySlaContent() {
  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#f9f7f7] text-[#484848]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#222222] mb-4 font-heading tracking-tight">
            Security & SLA
          </h1>
          <p className="text-lg text-[#666666]">
            Our commitment to keeping your data secure and our services highly available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="glass-panel p-6 rounded-2xl border border-rose-500/30 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-[#0071E3]" />
            </div>
            <h3 className="text-[#222222] font-bold mb-2">SOC 2 Type II</h3>
            <p className="text-xs text-[#666666]">Compliant infrastructure and strict access controls.</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-[#CFE4FF] flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#F0F7FF] flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-[#0071E3]" />
            </div>
            <h3 className="text-[#222222] font-bold mb-2">AES-256 Encryption</h3>
            <p className="text-xs text-[#666666]">All data is encrypted at rest and in transit.</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-[#CFE4FF] flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#F0F7FF] flex items-center justify-center mb-4">
              <Server className="w-6 h-6 text-[#0071E3]" />
            </div>
            <h3 className="text-[#222222] font-bold mb-2">99.99% SLA</h3>
            <p className="text-xs text-[#666666]">Financially backed uptime guarantee for enterprise.</p>
          </div>

        </div>

        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[#E5E5EA] space-y-10">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#222222]">Service Level Agreement (SLA)</h2>
            <p className="text-[#666666] leading-relaxed">
              Upvera targets 99.99% monthly uptime for its monitoring infrastructure and API endpoints. Any formal service credits must be defined in a customer agreement.
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#666666] mt-4">
              <li>99.9% - 99.99% Uptime: 10% Service Credit</li>
              <li>99.0% - 99.9% Uptime: 30% Service Credit</li>
              <li>Less than 99.0% Uptime: 100% Service Credit</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#222222]">Data Security & Encryption</h2>
            <p className="text-[#666666] leading-relaxed">
              Data transmitted between your browser or servers and Upvera should use TLS 1.2 or higher. Passwords are stored as secure hashes; production operators are responsible for configuring encryption for other sensitive data.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#222222]">Vulnerability Management</h2>
            <p className="text-[#666666] leading-relaxed">
              If you believe you have found a security vulnerability, contact the address configured by the Upvera operator. Do not include secrets or personal data in the initial report.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
