'use client';

import { motion } from 'motion/react';
import { Wrench01Icon as Wrench, Clock01Icon as Clock, Settings01Icon as Construction } from "hugeicons-react";

export default function UnderConstruction() {
  return (
    <div className="signal-grid flex min-h-screen items-center justify-center bg-[#F4F7F2] p-4 py-50 text-[#163300]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl mx-auto"
      >
        {/* Animated Construction Icon */}
        <motion.div
          animate={{ 
            rotate: [0, -10, 10, -10, 0],
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="mb-8"
        >
          <Construction className="mx-auto h-24 w-24 text-[#49A010]" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 font-heading text-4xl font-bold text-[#163300] md:text-6xl"
        >
          Under Construction
        </motion.h1>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8 text-lg leading-relaxed text-[#56705D] md:text-xl"
        >
          We&lsquo;re working hard to bring you something amazing! 
          <br />
          This page will be available soon.
        </motion.p>

        {/* Progress Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center items-center gap-6 mb-8"
        >
          <div className="flex items-center gap-2 text-[#56705D]">
            <Wrench className="w-5 h-5 text-[#49A010]" />
            <span className="text-sm">Building</span>
          </div>
          <div className="flex items-center gap-2 text-[#56705D]">
            <Clock className="w-5 h-5 text-[#49A010]" />
            <span className="text-sm">Coming Soon</span>
          </div>
        </motion.div>

        {/* Animated Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-8"
        >
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#DCE7DA]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "65%" }}
              transition={{ 
                duration: 2,
                delay: 1,
                ease: "easeOut"
              }}
              className="h-full rounded-full bg-linear-to-r from-[#163300] to-[#9FE870]"
            />
          </div>
          <p className="mt-2 text-sm text-[#6B826F]">65% Complete</p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mx-auto max-w-md rounded-2xl border border-[#D5E1D3] bg-white p-6 shadow-[0_18px_45px_rgba(22,51,0,.08)]"
        >
          <p className="mb-4 text-[#294F36]">
            Need immediate assistance?
          </p>
          <a
            href="mailto:info@zerophotography.com"
            className="inline-flex items-center rounded-full bg-[#9FE870] px-6 py-3 font-semibold text-[#163300] transition-all hover:scale-105 hover:bg-[#8FE15F]"
          >
            Contact Us
          </a>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="absolute top-1/4 left-1/4 text-[#49A010]/20"
        >
          <Wrench className="w-8 h-8" />
        </motion.div>
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 1
          }}
          className="absolute bottom-1/4 right-1/4 text-[#49A010]/20"
        >
          <Construction className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </div>
  );
}
