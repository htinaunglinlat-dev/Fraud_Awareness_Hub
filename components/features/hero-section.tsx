"use client";

import { AlertTriangle, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/section/animated-background";
import { hubStats } from "@/lib/data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden text-red-950">
      <AnimatedBackground />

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
            Digital Fraud Pattern <br /> &amp; Awareness Hub
          </h1>
        </motion.div>
        {/* Urgent Warning Banner - Glass Effect */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-start gap-3 rounded-xl p-4 mb-8 border-2 border-red-500/55 bg-red-500/20 shadow-lg backdrop-blur-3xl backdrop-saturate-150"
        >
          <AlertTriangle className="size-14 text-red-500 mt-0.5" />
          <div>
            <h2 className="font-semibold text-2xl text-red-500">
              Trending Scam Alert
            </h2>
            <p className="text-slate-300 mt-1">
              Fake KPay APK links are circulating in Viber groups across Yangon
              and Mandalay. Never download apps outside official app stores.
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10"
        >
          Protecting Myanmar communities from digital banking scams. Learn to
          identify Fake APKs, phishing links, and social engineering attacks
          before they steal your money.
        </motion.p>

        {/* Stats Grid - Glass Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {hubStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="rounded-xl p-5 text-center border border-white/55 bg-white/5 shadow-lg backdrop-blur-3xl backdrop-saturate-150 text-white"
            >
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-white mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
