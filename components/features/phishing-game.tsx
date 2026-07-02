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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { gameScenarios, type GameScenario, type MessageChannel } from "@/lib/data";

// Icon and color mapping for each message channel
const channelConfig: Record<
  MessageChannel,
  { icon: React.ElementType; bg: string; label: string }
> = {
  SMS: { icon: Phone, bg: "bg-green-100 text-green-800", label: "SMS" },
  Viber: {
    icon: MessageSquare,
    bg: "bg-purple-100 text-purple-800",
    label: "Viber",
  },
  Email: { icon: Mail, bg: "bg-blue-100 text-blue-800", label: "Email" },
};

type GameState = "playing" | "feedback" | "finished";

/**
 * Interactive "Phishing or Not?" mini-game component.
 *
 * State management:
 * - currentScenario: index of the scenario being displayed
 * - gameState: 'playing' (awaiting answer), 'feedback' (showing result), 'finished' (all done)
 * - score: number of correct answers
 * - selectedAnswer: the user's last choice (null until they pick)
 * - scenarios: shuffled copy of gameScenarios for variety
 */
export function PhishingGame() {
  // Shuffle scenarios on component mount for replayability
  const [scenarios] = useState<GameScenario[]>(() =>
    [...gameScenarios].sort(() => Math.random() - 0.5)
  );

  // Current scenario index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Game state: playing → feedback → playing → ... → finished
  const [gameState, setGameState] = useState<GameState>("playing");

  // Running score
  const [score, setScore] = useState(0);

  // What the user selected (true = Scam, false = Legit, null = not yet answered)
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);

  // The current scenario object
  const scenario = scenarios[currentIndex];
  const channel = channelConfig[scenario.channel];

  /**
   * Handle the user's answer.
   * Compares their choice to the correct answer, updates score,
   * and switches to feedback state.
   */
  const handleAnswer = useCallback(
    (answer: boolean) => {
      setSelectedAnswer(answer);
      if (answer === scenario.isScam) {
        setScore((prev) => prev + 1);
      }
      setGameState("feedback");
    },
    [scenario]
  );

  /**
   * Move to the next scenario, or finish the game.
   */
  const handleNext = useCallback(() => {
    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setGameState("playing");
    } else {
      setGameState("finished");
    }
  }, [currentIndex, scenarios.length]);

  /**
   * Reset the game to play again.
   */
  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setGameState("playing");
  }, []);

  // Whether the user got the current question correct
  const isCorrect = selectedAnswer === scenario.isScam;

  // ─── Finished Screen ───────────────────────────────────────────
  if (gameState === "finished") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <Card className="border-2">
          <CardHeader>
            <div className="mx-auto mb-4 p-4 bg-yellow-50 rounded-full w-fit">
              <Trophy className="h-12 w-12 text-yellow-500" />
            </div>
            <CardTitle className="text-3xl">Game Complete!</CardTitle>
            <CardDescription className="text-lg">
              You scored <span className="font-bold text-red-600">{score}</span>{" "}
              out of <span className="font-bold">{scenarios.length}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Score feedback message */}
            <p className="text-gray-600">
              {score === scenarios.length
                ? "Perfect score! You're a fraud detection expert! 🎉"
                : score >= scenarios.length * 0.7
                ? "Great job! You have a keen eye for scams. 👏"
                : "Keep learning! Review the scam patterns to improve your detection skills. 📚"}
            </p>
            <Button onClick={handleRestart} size="lg">
              <RotateCcw className="h-4 w-4 mr-2" />
              Play Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ─── Playing / Feedback Screen ─────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>
            Question {currentIndex + 1} of {scenarios.length}
          </span>
          <span>
            Score: {score}/{scenarios.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-red-600 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${((currentIndex + 1) / scenarios.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Message Card — styled like a real message */}
      <Card className="mb-6 border-2">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className={channel.bg}>
              <channel.icon className="h-3 w-3 mr-1" />
              {channel.label}
            </Badge>
            <span className="text-sm text-gray-500">From: {scenario.sender}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 rounded-lg p-4 border">
            <p className="text-sm leading-relaxed">{scenario.message}</p>
          </div>
        </CardContent>
      </Card>

      {/* Answer Buttons (hidden during feedback) */}
      {gameState === "playing" && (
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Button
            onClick={() => handleAnswer(false)}
            variant="outline"
            size="lg"
            className="flex-1 border-green-300 hover:bg-green-50 hover:text-green-700"
          >
            <CheckCircle2 className="h-5 w-5 mr-2 text-green-600" />
            Legit
          </Button>
          <Button
            onClick={() => handleAnswer(true)}
            variant="outline"
            size="lg"
            className="flex-1 border-red-300 hover:bg-red-50 hover:text-red-700"
          >
            <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
            Scam
          </Button>
        </div>
      )}

      {/* Feedback Panel */}
      {gameState === "feedback" && (
        <div className="space-y-4 animate-in slide-in-from-bottom-4">
          {/* Correct/Incorrect Banner */}
          <div
            className={`rounded-lg p-4 flex items-center gap-3 ${
              isCorrect
                ? "bg-green-50 border border-green-200"
                : "bg-red-50 border border-red-200"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
            ) : (
              <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
            )}
            <div>
              <p
                className={`font-semibold ${
                  isCorrect ? "text-green-800" : "text-red-800"
                }`}
              >
                {isCorrect ? "Correct!" : "Incorrect!"}
              </p>
              <p className="text-sm text-gray-600">
                This message is{" "}
                <span className="font-bold">
                  {scenario.isScam ? "a SCAM" : "LEGITIMATE"}
                </span>
              </p>
            </div>
          </div>

          {/* Explanation */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-blue-800">{scenario.explanation}</p>
          </div>

          {/* Red Flags (only shown for scam messages) */}
          {scenario.isScam && scenario.redFlags.length > 0 && (
            <div className="bg-red-50 rounded-lg p-4 border border-red-200">
              <p className="text-xs font-semibold text-red-800 mb-2">
                Red Flags:
              </p>
              <ul className="space-y-1">
                {scenario.redFlags.map((flag, i) => (
                  <li
                    key={i}
                    className="text-xs text-red-700 flex items-start gap-1"
                  >
                    <span className="text-red-500 mt-0.5">•</span>
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Next Button */}
          <Button onClick={handleNext} size="lg" className="w-full">
            {currentIndex < scenarios.length - 1
              ? "Next Question"
              : "See Results"}
          </Button>
        </div>
      )}
    </div>
  );
}
