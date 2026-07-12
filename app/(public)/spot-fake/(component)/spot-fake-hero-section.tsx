"use client";

import { AlertTriangle, SearchAlert, ShieldCheckIcon } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/section/animated-background";
import { SecurityTipCard } from "@/components/card/security-tip-card";

export function SpotFakeHeroSection() {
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
            Spot the Fake Slip
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10"
        >
          Train your eye to catch altered amounts, suspicious reference numbers,
          and inconsistent payment details before accepting a transfer.
        </motion.p>
        {/* Urgent Warning Banner - Glass Effect */}
        <div className="flex gap-10">
          {/* <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-start gap-5 rounded-xl p-4 mb-8 border-2 border-blue-500/55 bg-blue-500/20 shadow-lg backdrop-blur-3xl backdrop-saturate-150"
          >
            <SearchAlert className="size-14 text-blue-500 mt-0.5" />
            <div>
              <h2 className="font-semibold text-2xl text-blue-500">
                Check every detail
              </h2>
              <p className="text-slate-300 mt-1">
                Compare the sender, amount, date, and transaction ID with the
                payment shown in your official banking app.
              </p>
            </div>
          </motion.div> */}
          <SecurityTipCard
            type="warning"
            // Icon={SearchAlert}
            title="Check every detail"
            description="Compare the sender, amount, date, and transaction ID with the payment shown in your official banking app."
          />
          <SecurityTipCard
            type="danger"
            // Icon={AlertTriangle}
            title="Confirm independently"
            description="Never trust a screenshot alone. Check your balance or transaction history before handing over goods or sending money."
          />
        </div>
      </div>
    </section>
  );
}
