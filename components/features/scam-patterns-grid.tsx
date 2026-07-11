"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tag } from "lucide-react";
import { scamPatterns, type ScamCategory } from "@/lib/data";
import { ScamCard } from "./scam-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories: ScamCategory[] = [
  "Fake APK",
  "Phishing Link",
  "Social Engineering",
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.96,
    transition: { duration: 0.25 },
  },
};

export function ScamPatternsGrid() {
  const [activeFilter, setActiveFilter] = useState<ScamCategory | null>(null);

  const filteredPatterns = activeFilter
    ? scamPatterns.filter((p) => p.category === activeFilter)
    : scamPatterns;

  return (
    <section className="relative overflow-hidden px-4 py-16 md:py-24">
      {/* Background accents */}
      <div className="absolute top-20 left-[10%] h-48 w-48 rounded-full bg-red-200/20 blur-3xl" />
      <div className="absolute right-[8%] bottom-16 h-40 w-40 rounded-full bg-orange-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-red-800 shadow-sm backdrop-blur-sm">
            <span className="text-base">🛡</span>
            Know the tactics
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
            Common Scam Patterns
          </h2>
          <p className="mt-3 text-base leading-7 text-gray-600 md:text-lg">
            Learn to recognize the most common digital scams targeting Myanmar
            users.
          </p>
        </motion.div>

        {/* Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mb-8"
        >
          {/* Mobile: Select dropdowns */}
          <div className="grid grid-cols-2 gap-2 md:hidden">
            <Select
              value={activeFilter ?? "all"}
              onValueChange={(v) =>
                setActiveFilter(v === "all" ? null : (v as ScamCategory))
              }
            >
              <SelectTrigger className="h-11 min-w-0 rounded-full border-border/70 bg-background/90 px-3 shadow-none backdrop-blur-sm focus:ring-2 focus:ring-red-300/30 sm:px-4">
                <div className="flex min-w-0 items-center gap-2">
                  <Tag className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <SelectValue placeholder="All tags" />
                </div>
              </SelectTrigger>
              <SelectContent className="max-h-[min(22rem,var(--radix-select-content-available-height))]">
                <SelectItem value="all">All</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Desktop: Button pills */}
          <div className="hidden flex-wrap gap-2 md:flex">
            <button
              onClick={() => setActiveFilter(null)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                activeFilter === null
                  ? "bg-red-600 text-white shadow-md shadow-red-200/50"
                  : "bg-white/80 text-gray-600 shadow-sm backdrop-blur-sm hover:bg-gray-100"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeFilter === cat
                    ? "bg-red-600 text-white shadow-md shadow-red-200/50"
                    : "bg-white/80 text-gray-600 shadow-sm backdrop-blur-sm hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Scam Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPatterns.map((pattern) => (
              <motion.div
                key={pattern.id}
                layout
                variants={item}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <ScamCard pattern={pattern} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
