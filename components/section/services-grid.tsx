"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileSearch,
  Gamepad2,
  Landmark,
  LinkIcon,
  MessageSquareWarning,
  Package,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Scam Pattern Library",
    short: "Explore 47+ documented scam types with red flags and real examples.",
    icon: ShieldCheck,
    href: "/patterns",
    gradient: "from-red-500 to-orange-500",
  },
  {
    title: "Phishing or Not?",
    short: "Quick quiz to sharpen your ability to spot scam messages.",
    icon: Gamepad2,
    href: "/game",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Scammer Chat Simulator",
    short: "Role-play realistic scam conversations and practise safe responses.",
    icon: MessageSquareWarning,
    href: "/simulator",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Spot the Fake Slip",
    short: "Visual challenge to find warning signs in fake payment slips.",
    icon: FileSearch,
    href: "/spot-fake",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    title: "Fake APK Detection",
    short: "Learn how malicious APKs work and how to verify app authenticity.",
    icon: Package,
    href: "/patterns",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "OTP & Phishing Awareness",
    short: "Understand why sharing OTPs is always dangerous, no matter the story.",
    icon: LinkIcon,
    href: "/patterns",
    gradient: "from-rose-500 to-red-500",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

export function ServicesGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {heading && (
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-primary tracking-wider uppercase">
              What we offer
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Featured Resources
            </h2>
            <p className="text-muted-foreground mt-3">
              Interactive tools and guides to protect yourself from digital
              fraud.
            </p>
          </div>
        )}

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.title} variants={item}>
                <motion.div
                  className="h-full"
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Link
                    href={s.href}
                    className="group relative flex h-full min-h-56 flex-col overflow-hidden rounded-3xl border border-border bg-white dark:bg-slate-900 p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                  >
                    {/* Gradient glow blob */}
                    <div
                      className={`absolute -top-10 -right-10 h-40 w-40 rounded-full bg-linear-to-br ${s.gradient} opacity-10 group-hover:opacity-20 blur-2xl transition-opacity`}
                    />

                    <div className="relative flex items-start justify-between">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br ${s.gradient} text-white shadow-sm`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
                    </div>

                    <div className="mt-auto pt-6">
                      <h3 className="text-lg font-semibold">{s.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {s.short}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
