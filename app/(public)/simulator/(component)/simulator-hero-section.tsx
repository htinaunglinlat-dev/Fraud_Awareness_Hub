"use client";

import { AlertTriangle, ShieldCheck, ShieldCheckIcon } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/section/animated-background";
import { hubStats } from "@/lib/data";

export function SimulatorHeroSection() {
  return (
    <section className="relative overflow-hidden text-red-950">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-4 pt-28 pb-12 md:pt-32 md:pb-20">
        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-start gap-3 mb-4"
        >
          {" "}
          <h1 className="text-3xl md:text-7xl font-bold text-white leading-tight">
            Scammer Chat Simulator
          </h1>
        </motion.div>
        {/* Urgent Warning Banner - Glass Effect */}
        <div className="flex gap-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-start gap-3 rounded-xl p-4 mb-8 border-2 border-red-500/55 bg-red-500/20 shadow-lg backdrop-blur-3xl backdrop-saturate-150"
          >
            <AlertTriangle className="size-14 text-red-500 mt-0.5" />
            <div>
              <h2 className="font-semibold text-2xl text-red-500">
                Never share OTPs
              </h2>
              <p className="text-slate-300 mt-1">
                Legitimate banks will never ask for your OTP via chat or phone.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-start gap-3 rounded-xl p-4 mb-8 border-2 border-green-500/55 bg-green-500/20 shadow-lg backdrop-blur-3xl backdrop-saturate-150"
          >
            <ShieldCheckIcon className="size-14 text-green-500 mt-0.5" />
            <div>
              <h2 className="font-semibold text-2xl text-green-500">
                Verify first
              </h2>
              <p className="text-slate-300 mt-1">
                Always call your bank directly using the official number on your
                card.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
