import { Gamepad2, ScanSearch, ShieldCheck, Zap } from "lucide-react";
import { PhishingGame } from "@/components/features/phishing-game";
import { AnimatedBackground } from "@/components/section/animated-background";

const gameFeatures = [
  { label: "8 scenarios", icon: Gamepad2 },
  { label: "Instant feedback", icon: Zap },
  { label: "Practical red flags", icon: ScanSearch },
] as const;

export default function GamePage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <section className="relative isolate overflow-hidden">
        <AnimatedBackground />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
              Interactive safety training
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
              Phishing{" "}
              <span className="bg-linear-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                or Not?
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 md:text-xl md:leading-8">
              Read messages inspired by real scam tactics, make your call, and
              learn which details reveal the truth.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {gameFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.label}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-zinc-300 backdrop-blur-sm"
                  >
                    <Icon className="h-4 w-4 text-cyan-400" />
                    {feature.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-20 -mt-8 px-4 pb-20 md:-mt-12 md:pb-28">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
          <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-5 py-3 text-xs text-zinc-500 sm:px-7">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Training session ready
            </div>
            <span className="hidden sm:inline">
              Choose carefully — there is no timer
            </span>
          </div>
          <PhishingGame />
        </div>
      </section>
    </div>
  );
}
