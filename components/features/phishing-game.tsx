"use client";

import { useState, useCallback } from "react";
import {
  MessageSquare,
  Mail,
  Phone,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  AlertTriangle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  gameScenarios,
  type GameScenario,
  type MessageChannel,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const channelConfig: Record<
  MessageChannel,
  { icon: React.ElementType; bg: string; label: string }
> = {
  SMS: {
    icon: Phone,
    bg: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30",
    label: "SMS",
  },
  Viber: {
    icon: MessageSquare,
    bg: "bg-violet-500/15 text-violet-400 ring-violet-500/30",
    label: "Viber",
  },
  Email: {
    icon: Mail,
    bg: "bg-sky-500/15 text-sky-400 ring-sky-500/30",
    label: "Email",
  },
};

type GameState = "playing" | "feedback" | "finished";

export function PhishingGame() {
  const [scenarios] = useState<GameScenario[]>(() =>
    [...gameScenarios].sort(() => Math.random() - 0.5),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [gameState, setGameState] = useState<GameState>("playing");
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);

  const scenario = scenarios[currentIndex];
  const channel = channelConfig[scenario.channel];
  const isCorrect = selectedAnswer === scenario.isScam;
  const progress = ((currentIndex + 1) / scenarios.length) * 100;

  const handleAnswer = useCallback(
    (answer: boolean) => {
      setSelectedAnswer(answer);
      if (answer === scenario.isScam) {
        setScore((prev) => prev + 1);
      }
      setGameState("feedback");
    },
    [scenario],
  );

  const handleNext = useCallback(() => {
    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setGameState("playing");
    } else {
      setGameState("finished");
    }
  }, [currentIndex, scenarios.length]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setGameState("playing");
  }, []);

  // ─── Finished Screen ───────────────────────────────────────────
  if (gameState === "finished") {
    const percentage = Math.round((score / scenarios.length) * 100);
    const isPerfect = score === scenarios.length;
    const isGood = score >= scenarios.length * 0.7;

    return (
      <div className="px-4 py-16 text-center">
        <div className="mx-auto max-w-md">
          <div
            className={cn(
              "mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full",
              isPerfect
                ? "bg-yellow-500/15"
                : isGood
                  ? "bg-emerald-500/15"
                  : "bg-sky-500/15",
            )}
          >
            <Trophy
              className={cn(
                "h-10 w-10",
                isPerfect
                  ? "text-yellow-400"
                  : isGood
                    ? "text-emerald-400"
                    : "text-sky-400",
              )}
            />
          </div>

          <h2 className="text-2xl font-bold text-white">Game Complete!</h2>

          <div className="mt-4 flex items-baseline justify-center gap-1">
            <span className="text-5xl font-bold text-white">{score}</span>
            <span className="text-lg text-zinc-500">/ {scenarios.length}</span>
          </div>

          <p className="mt-2 text-sm text-zinc-400">{percentage}% accuracy</p>

          <p className="mt-6 text-zinc-300">
            {isPerfect
              ? "Perfect score! You're a fraud detection expert."
              : isGood
                ? "Great instincts! You spotted most of the red flags."
                : "Keep practicing — every scenario teaches you something new."}
          </p>

          <Button
            onClick={handleRestart}
            size="lg"
            className="mt-8 bg-zinc-100 text-zinc-900 hover:bg-white"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Play Again
          </Button>
        </div>
      </div>
    );
  }

  // ─── Playing / Feedback Screen ─────────────────────────────────
  return (
    <div className="px-4 py-8">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm text-zinc-400 mb-3">
          <span>
            Question {currentIndex + 1} of {scenarios.length}
          </span>
          <span className="font-medium text-white">{score} correct</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Message Card */}
      <div className="mb-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-5 py-3">
          <div className="flex items-center gap-2.5">
            <Badge
              variant="secondary"
              className={cn("gap-1.5 ring-1", channel.bg)}
            >
              <channel.icon className="h-3 w-3" />
              {channel.label}
            </Badge>
          </div>
          <span className="text-xs text-zinc-500">From: {scenario.sender}</span>
        </div>

        {/* Message Body */}
        <div className="p-5">
          <div className="rounded-xl bg-zinc-800/50 p-4 ring-1 ring-inset ring-zinc-700/50">
            <p className="text-sm leading-relaxed text-zinc-300">
              {scenario.message}
            </p>
          </div>
        </div>
      </div>

      {/* Answer Buttons */}
      {gameState === "playing" && (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleAnswer(false)}
            className="group relative flex items-center justify-center gap-2 rounded-xl border-2 border-zinc-700 bg-zinc-800 px-4 py-4 text-sm font-medium text-zinc-300 shadow-sm transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300 hover:shadow-md active:scale-[0.98]"
          >
            <CheckCircle2 className="h-5 w-5 text-emerald-500 transition-colors group-hover:text-emerald-400" />
            Legit
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="group relative flex items-center justify-center gap-2 rounded-xl border-2 border-zinc-700 bg-zinc-800 px-4 py-4 text-sm font-medium text-zinc-300 shadow-sm transition-all hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-300 hover:shadow-md active:scale-[0.98]"
          >
            <AlertTriangle className="h-5 w-5 text-red-500 transition-colors group-hover:text-red-400" />
            Scam
          </button>
        </div>
      )}

      {/* Feedback */}
      {gameState === "feedback" && (
        <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-300">
          {/* Next */}
          <div className="flex items-center justify-end">
            <Button
              onClick={handleNext}
              size="lg"
              className="group h-11 rounded-xl border border-red-400/30 bg-linear-to-r from-blue-800 to-sky-600 px-5 font-semibold text-white shadow-lg shadow-blue-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/20 active:translate-y-0"
            >
              {currentIndex < scenarios.length - 1 ? (
                <>
                  Next Question
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              ) : (
                <>
                  See Results
                  <Sparkles className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
                </>
              )}
            </Button>
          </div>
          {/* Result Banner */}
          <div
            className={cn(
              "flex items-center gap-3 rounded-xl p-4 ring-1",
              isCorrect
                ? "bg-emerald-500/10 ring-emerald-500/20"
                : "bg-red-500/10 ring-red-500/20",
            )}
          >
            {isCorrect ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0 text-red-400" />
            )}
            <div>
              <p
                className={cn(
                  "font-semibold",
                  isCorrect ? "text-emerald-300" : "text-red-300",
                )}
              >
                {isCorrect ? "Correct!" : "Not quite!"}
              </p>
              <p className="text-sm text-zinc-400">
                This is{" "}
                <span
                  className={cn(
                    "font-bold",
                    isCorrect ? "text-emerald-300" : "text-red-300",
                  )}
                >
                  {scenario.isScam ? "a scam" : "legitimate"}
                </span>
              </p>
            </div>
          </div>

          {/* Explanation */}
          <div className="rounded-xl bg-sky-500/10 p-4 ring-1 ring-sky-500/20">
            <p className="text-sm leading-relaxed text-sky-200">
              {scenario.explanation}
            </p>
          </div>

          {/* Red Flags */}
          {scenario.isScam && scenario.redFlags.length > 0 && (
            <div className="rounded-xl bg-red-500/10 p-4 ring-1 ring-red-500/20">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                Red flags
              </p>
              <ul className="space-y-1.5">
                {scenario.redFlags.map((flag, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-red-300"
                  >
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-red-500" />
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
