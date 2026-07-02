"use client";

import { useState } from "react";
import { scamPatterns, type ScamCategory } from "@/lib/data";
import { ScamCard } from "./scam-card";

/**
 * Displays a filterable grid of scam pattern cards.
 * Users can filter by category: Fake APK, Phishing Link, Social Engineering.
 * Uses responsive grid: 1 col on mobile, 2 on tablet, 3 on desktop.
 */
export function ScamPatternsGrid() {
  // State: currently active category filter (null = show all)
  const [activeFilter, setActiveFilter] = useState<ScamCategory | null>(null);

  // Categories for the filter buttons
  const categories: ScamCategory[] = [
    "Fake APK",
    "Phishing Link",
    "Social Engineering",
  ];

  // Filter scam patterns based on active filter
  const filteredPatterns = activeFilter
    ? scamPatterns.filter((p) => p.category === activeFilter)
    : scamPatterns;

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Common Scam Patterns
      </h2>
      <p className="text-gray-500 mb-6">
        Learn to recognize the most common digital scams targeting Myanmar
        users.
      </p>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveFilter(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === null
              ? "bg-red-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === cat
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Scam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatterns.map((pattern) => (
          <ScamCard key={pattern.id} pattern={pattern} />
        ))}
      </div>
    </section>
  );
}
