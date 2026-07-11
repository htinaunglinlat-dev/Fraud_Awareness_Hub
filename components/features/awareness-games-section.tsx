"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileSearch,
  Gamepad2,
  MessageSquareWarning,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const games = [
  {
    href: "/game",
    title: "Phishing or Not?",
    description: "Identify scam messages and sharpen your instincts.",
    eyebrow: "Quick quiz",
    icon: Gamepad2,
    accent: "text-red-700",
    iconBackground: "bg-red-100",
    glow: "group-hover:shadow-red-200/70",
    gradient: "from-red-500 to-orange-500",
  },
  {
    href: "/simulator",
    title: "Scammer Chat Simulator",
    description: "Practise responding safely to a realistic OTP scam.",
    eyebrow: "Role-play",
    icon: MessageSquareWarning,
    accent: "text-purple-700",
    iconBackground: "bg-purple-100",
    glow: "group-hover:shadow-purple-200/70",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    href: "/spot-fake",
    title: "Spot the Fake Slip",
    description: "Find three warning signs in a fake payment slip.",
    eyebrow: "Visual challenge",
    icon: FileSearch,
    accent: "text-orange-700",
    iconBackground: "bg-orange-100",
    glow: "group-hover:shadow-orange-200/70",
    gradient: "from-orange-500 to-yellow-500",
  },
] as const;

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function AwarenessGamesSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-orange-50/70 via-white to-white px-4 py-16 md:py-24">
      <div className="absolute top-12 left-[8%] h-36 w-36 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="absolute right-[5%] bottom-8 h-48 w-48 rounded-full bg-red-200/25 blur-3xl" />

      <motion.div
        className="relative mx-auto max-w-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
      >
        <motion.div className="mx-auto mb-10 " variants={item}>
          <h2 className="text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
            Test Your Awareness
          </h2>
          <p className="mt-3 text-base leading-7 text-gray-600 md:text-lg">
            Try short, practical challenges based on the scam tactics people
            encounter every day.
          </p>
        </motion.div>

        <motion.div
          className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3"
          variants={container}
        >
          {games.map((game) => {
            const Icon = game.icon;

            return (
              <motion.div key={game.href} variants={item}>
                <motion.div
                  className="h-full"
                  whileHover={{ y: -7 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                >
                  <Link
                    href={game.href}
                    className={`group relative flex h-full min-h-64 flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-orange-200 hover:shadow-xl ${game.glow}`}
                  >
                    {/* Gradient glow blob */}
                    <div
                      className={`absolute -top-10 -right-10 h-40 w-40 rounded-full bg-linear-to-br ${game.gradient} opacity-10 group-hover:opacity-20 blur-2xl transition-opacity`}
                    />

                    <div className="relative mb-8 flex items-start justify-between">
                      <div
                        className={`rounded-2xl p-3.5 transition-transform duration-300 group-hover:scale-110 ${game.iconBackground}`}
                      >
                        <Icon className={`h-7 w-7 ${game.accent}`} />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-gray-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gray-900" />
                    </div>

                    <div className="relative mt-auto">
                      <p
                        className={`mb-2 text-xs font-bold tracking-widest uppercase ${game.accent}`}
                      >
                        {game.eyebrow}
                      </p>
                      <h3 className="text-xl font-bold text-gray-950">
                        {game.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {game.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
