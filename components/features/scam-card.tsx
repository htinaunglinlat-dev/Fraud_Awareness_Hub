"use client";

import {
  AlertTriangle,
  Download,
  Landmark,
  Link,
  Package,
  Phone,
  Quote,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ScamPattern } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  download: Download,
  link: Link,
  phone: Phone,
  users: Users,
  package: Package,
  landmark: Landmark,
};

const categoryColors: Record<string, string> = {
  "Fake APK": "bg-orange-100 text-orange-800",
  "Phishing Link": "bg-blue-100 text-blue-800",
  "Social Engineering": "bg-purple-100 text-purple-800",
};

const categoryGradients: Record<string, string> = {
  "Fake APK": "from-orange-500 to-amber-500",
  "Phishing Link": "from-blue-500 to-cyan-500",
  "Social Engineering": "from-purple-500 to-pink-500",
};

const categoryGlows: Record<string, string> = {
  "Fake APK": "group-hover:shadow-orange-200/70",
  "Phishing Link": "group-hover:shadow-blue-200/70",
  "Social Engineering": "group-hover:shadow-purple-200/70",
};

type ScamCardProps = {
  pattern: ScamPattern;
};

export function ScamCard({ pattern }: ScamCardProps) {
  const Icon = iconMap[pattern.icon] ?? AlertTriangle;

  const gradient =
    categoryGradients[pattern.category] ?? "from-red-500 to-orange-500";

  const glow =
    categoryGlows[pattern.category] ?? "group-hover:shadow-red-200/70";

  return (
    <article
      tabIndex={0}
      className="group relative h-full min-h-[380px] outline-none [perspective:1200px]"
    >
      {/* Rotating card */}
      <div
        className={cn(
          "relative h-full min-h-[380px] rounded-3xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "[transform-style:preserve-3d]",
          "group-hover:[transform:rotateY(180deg)]",
          "group-focus:[transform:rotateY(180deg)]",
          "group-hover:shadow-2xl",
          "group-focus:shadow-2xl",
          glow,
        )}
      >
        {/* Front */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm [backface-visibility:hidden]">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-linear-to-br opacity-10 blur-3xl",
              gradient,
            )}
          />

          <div className="relative flex h-full flex-col p-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div
                className={cn(
                  "grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br text-white shadow-md",
                  gradient,
                )}
              >
                <Icon className="size-5" />
              </div>

              <Badge
                variant="secondary"
                className={cn(
                  "shrink-0 border-0 px-2.5 py-1 text-[11px] font-semibold",
                  categoryColors[pattern.category],
                )}
              >
                {pattern.category}
              </Badge>
            </div>

            {/* Main information */}
            <div className="mt-7">
              <h3 className="text-xl font-bold tracking-tight text-gray-950">
                {pattern.title}
              </h3>

              <p className="mt-3 text-[15px] leading-7 text-gray-600">
                {pattern.description}
              </p>
            </div>

            {/* Hover instruction */}
            <div className="mt-auto pt-8">
              <div className="flex items-center gap-2 border-t border-gray-100 pt-4 text-sm font-medium text-gray-500">
                <AlertTriangle className="size-4 text-orange-500" />
                Hover to reveal warning signs
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl border border-red-200 bg-white shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {/* Top accent */}
          <div className="absolute inset-x-0 top-0 h-1.5 bg-red-600" />

          <div className="relative flex h-full flex-col p-6">
            {/* Back header */}
            <div className="flex items-center justify-between gap-4 border-b border-red-500 pb-4">
              <div className="flex items-center gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">
                  <AlertTriangle className="size-5" />
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-red-500">
                    Warning signs
                  </p>

                  <h3 className="text-lg font-bold text-gray-950">Red Flags</h3>
                </div>
              </div>

              <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700">
                {pattern.redFlags.length}
              </span>
            </div>

            {/* Red flags */}
            <ul className="mt-5 space-y-3">
              {pattern.redFlags.map((flag, index) => (
                <li
                  key={`${flag}-${index}`}
                  className="flex items-start gap-3 rounded-xl border border-red-500 bg-red-50/70 px-3.5 py-3"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {index + 1}
                  </span>

                  <span className="text-sm font-medium leading-5 text-red-950">
                    {flag}
                  </span>
                </li>
              ))}
            </ul>

            {/* Example */}
            {/* <div className="mt-auto pt-5">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Quote className="size-4 fill-gray-700 text-gray-700" />

                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-gray-600">
                    Scam example
                  </p>
                </div>

                <blockquote className="text-sm font-medium italic leading-6 text-gray-800">
                  &ldquo;{pattern.example}&rdquo;
                </blockquote>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </article>
  );
}
