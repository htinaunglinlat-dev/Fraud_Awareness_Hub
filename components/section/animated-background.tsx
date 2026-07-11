"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type AnimatedBackgroundProps = {
  className?: string;
};

const glowLayers = [
  {
    id: "cyan-left",
    className:
      "-left-[18%] -top-[45%] h-[140%] w-[55%] bg-cyan-400/35 blur-[150px]",
    animate: {
      x: [0, 35, -10, 0],
      y: [0, -20, 15, 0],
      scale: [1, 1.06, 0.98, 1],
    },
    duration: 20,
  },
  {
    id: "purple-left",
    className:
      "left-[17%] -top-[35%] h-[115%] w-[38%] bg-purple-600/30 blur-[160px]",
    animate: {
      x: [0, 25, -20, 0],
      y: [0, 15, -15, 0],
      scale: [1, 0.97, 1.05, 1],
    },
    duration: 24,
  },
  {
    id: "purple-right",
    className:
      "right-[4%] -top-[45%] h-[130%] w-[48%] bg-violet-600/35 blur-[170px]",
    animate: {
      x: [0, -30, 15, 0],
      y: [0, 20, -15, 0],
      scale: [1, 1.05, 0.98, 1],
    },
    duration: 22,
  },
  {
    id: "blue-right",
    className:
      "-right-[20%] -top-[40%] h-[145%] w-[55%] bg-blue-500/35 blur-[160px]",
    animate: {
      x: [0, -35, 10, 0],
      y: [0, -15, 20, 0],
      scale: [1, 0.98, 1.06, 1],
    },
    duration: 26,
  },
  {
    id: "green-center",
    className:
      "left-[48%] top-[20%] h-[70%] w-[25%] bg-emerald-500/10 blur-[130px]",
    animate: {
      x: [0, 15, -15, 0],
      y: [0, -20, 10, 0],
    },
    duration: 18,
  },
];

export function AnimatedBackground({ className }: AnimatedBackgroundProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#09090c]",
        className,
      )}
    >
      {/* Soft base tint */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,182,212,0.08),transparent_35%,transparent_60%,rgba(59,130,246,0.1))]" />

      {/* Animated gradient fields */}
      {glowLayers.map((glow) => (
        <motion.div
          key={glow.id}
          className={cn(
            "absolute rounded-full will-change-transform",
            glow.className,
          )}
          animate={reduceMotion ? undefined : glow.animate}
          transition={{
            duration: glow.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Keep the middle dark for readable hero content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,12,0.88)_0%,rgba(8,8,12,0.48)_33%,transparent_68%)]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Dark top and bottom edges */}
      <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/45" />

      {/* Side vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_180px_30px_rgba(0,0,0,0.55)]" />

      {/* Very subtle center highlight */}
      <div className="absolute left-1/2 top-[45%] h-40 w-[45%] -translate-x-1/2 rounded-full bg-white/[0.025] blur-[80px]" />
    </div>
  );
}
