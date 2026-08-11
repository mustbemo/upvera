"use client";
import React from 'react';
import { Shield01Icon as Shield, ServerStack01Icon as Server, LockKeyIcon as Lock } from "hugeicons-react";

export default function SecuritySlaContent() {
  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#F4F7F2] text-[#35573F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#163300] mb-4 font-heading tracking-tight">
            Security & SLA
          </h1>
          <p className="text-lg text-[#56705D]">
            Our commitment to keeping your data secure and our services highly available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-[#2F7212]" />
            </div>
            <h3 className="text-[#163300] font-bold mb-2">SOC 2 Type II</h3>
            <p className="text-xs text-[#56705D]">Compliant infrastructure and strict access controls.</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-[#C8DDBD] flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#EAF6E3] flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-[#2F7212]" />
            </div>
            <h3 className="text-[#163300] font-bold mb-2">AES-256 Encryption</h3>
            <p className="text-xs text-[#56705D]">All data is encrypted at rest and in transit.</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-[#BFD8B2] flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#EAF6E3] flex items-center justify-center mb-4">
              <Server className="w-6 h-6 text-[#2F7212]" />
            </div>
            <h3 className="text-[#163300] font-bold mb-2">99.99% SLA</h3>
            <p className="text-xs text-[#56705D]">Financially backed uptime guarantee for enterprise.</p>
          </div>

        </div>

        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[#D5E1D3] space-y-10">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#163300]">Service Level Agreement (SLA)</h2>
            <p className="text-[#56705D] leading-relaxed">
              Upvera targets 99.99% monthly uptime for its monitoring infrastructure and API endpoints. Any formal service credits must be defined in a customer agreement.
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#56705D] mt-4">
              <li>99.9% - 99.99% Uptime: 10% Service Credit</li>
              <li>99.0% - 99.9% Uptime: 30% Service Credit</li>
              <li>Less than 99.0% Uptime: 100% Service Credit</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#163300]">Data Security & Encryption</h2>
            <p className="text-[#56705D] leading-relaxed">
              Data transmitted between your browser or servers and Upvera should use TLS 1.2 or higher. Passwords are stored as secure hashes; production operators are responsible for configuring encryption for other sensitive data.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#163300]">Vulnerability Management</h2>
            <p className="text-[#56705D] leading-relaxed">
              If you believe you have found a security vulnerability, contact the address configured by the Upvera operator. Do not include secrets or personal data in the initial report.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
