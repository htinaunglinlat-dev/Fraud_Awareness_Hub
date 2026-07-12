"use client";

import { AlertTriangle, ShieldCheck, ShieldCheckIcon } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/section/animated-background";
import { hubStats } from "@/lib/data";
import { SecurityTipCard } from "@/components/card/security-tip-card";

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
          <SecurityTipCard
            type="danger"
            // Icon={AlertTriangle}
            title="Never share OTPs"
            description="Legitimate banks will never ask for your OTP via chat or phone."
          />
          <SecurityTipCard
            type="success"
            // Icon={ShieldCheckIcon}
            title="Never share OTPs"
            description="Always call your bank directly using the official number on your card."
          />
        </div>
      </div>
    </section>
  );
}
