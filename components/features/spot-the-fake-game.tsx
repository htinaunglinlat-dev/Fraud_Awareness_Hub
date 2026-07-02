"use client";

import { useState, useCallback } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Eye,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Anomaly definition — each represents a red flag the user must find.
 * - id: unique identifier
 * - label: field name shown on the slip
 * - value: the suspicious value displayed
 * - hint: explanation of why this is a red flag
 * - position: CSS classes for styling the hotspot
 */
interface Anomaly {
  id: string;
  label: string;
  value: string;
  hint: string;
}

/**
 * All three anomalies embedded in the fake payment slip.
 */
const anomalies: Anomaly[] = [
  {
    id: "transaction-id",
    label: "Transaction ID",
    value: "84721",
    hint: "Real transaction IDs are 10+ characters (e.g., TXN-20260702-84721). This ID is only 5 digits — a sign of a fabricated slip.",
  },
  {
    id: "amount",
    label: "Amount",
    value: "500,000 MMK",
    hint: "The amount uses a completely different font size and weight compared to other fields. Real slips have consistent formatting throughout.",
  },
  {
    id: "date",
    label: "Date & Time",
    value: "15/07/2026 14:32",
    hint: "This date is in the future! A transaction slip cannot have a date that hasn't happened yet. This is clearly fabricated.",
  },
];

type GameState = "playing" | "success";

/**
 * "Spot the Fake" mini-game component.
 *
 * Displays a realistic-looking KPay-style payment slip with 3 deliberate
 * anomalies (red flags). The user must click on the suspicious fields
 * to identify them. Finding all 3 wins the game.
 *
 * State management:
 * - foundAnomalies: Set of anomaly IDs the user has identified
 * - gameState: 'playing' or 'success'
 */
export function SpotTheFakeGame() {
  // Track which anomalies the user has found
  const [foundAnomalies, setFoundAnomalies] = useState<Set<string>>(new Set());

  // Game state
  const [gameState, setGameState] = useState<GameState>("playing");

  /**
   * Handle clicking on an anomaly hotspot.
   * Adds it to the found set and checks for win condition.
   */
  const handleAnomalyClick = useCallback(
    (anomalyId: string) => {
      if (gameState !== "playing") return;

      setFoundAnomalies((prev) => {
        const next = new Set(prev);
        next.add(anomalyId);
        // Check win condition: all 3 found
        if (next.size === anomalies.length) {
          setTimeout(() => setGameState("success"), 500);
        }
        return next;
      });
    },
    [gameState]
  );

  /**
   * Reset the game to play again.
   */
  const handleRestart = useCallback(() => {
    setFoundAnomalies(new Set());
    setGameState("playing");
  }, []);

  return (
    <div className="max-w-md mx-auto px-4 py-6">
      {/* Progress Counter */}
      <div className="text-center mb-6">
        <p className="text-sm text-gray-500">
          Red Flags Found:{" "}
          <span className="font-bold text-red-600">
            {foundAnomalies.size}
          </span>{" "}
          / {anomalies.length}
        </p>
        <div className="flex justify-center gap-2 mt-2">
          {anomalies.map((a) => (
            <div
              key={a.id}
              className={`w-3 h-3 rounded-full transition-colors ${
                foundAnomalies.has(a.id) ? "bg-red-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Instruction Banner */}
      {gameState === "playing" && (
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
          <Search className="h-4 w-4 text-blue-600 flex-shrink-0" />
          <p className="text-xs text-blue-800">
            Examine the payment slip below. Click on any field that looks
            suspicious or inconsistent.
          </p>
        </div>
      )}

      {/* ─── Fake Payment Slip ─────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
        {/* Slip Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-5 text-center">
          <p className="text-lg font-bold tracking-wide">KPay</p>
          <p className="text-xs text-purple-200 mt-1">Payment Successful</p>
        </div>

        {/* Green Checkmark */}
        <div className="flex justify-center -mt-4">
          <div className="bg-green-500 rounded-full p-2 shadow-md">
            <CheckCircle2 className="h-6 w-6 text-white" />
          </div>
        </div>

        {/* Slip Body */}
        <div className="p-5 space-y-4">
          {/* Amount — ANOMALY: inconsistent font size */}
          <button
            onClick={() => handleAnomalyClick("amount")}
            disabled={foundAnomalies.has("amount")}
            className={`w-full text-center p-3 rounded-lg transition-all ${
              foundAnomalies.has("amount")
                ? "bg-red-50 border-2 border-red-400 ring-2 ring-red-200"
                : "hover:bg-gray-50 cursor-pointer border-2 border-transparent"
            }`}
          >
            <p className="text-xs text-gray-500">Amount</p>
            {/* RED FLAG: Font is way too large and bold compared to other fields */}
            <p
              className={`font-extrabold tracking-tight ${
                foundAnomalies.has("amount")
                  ? "text-red-600 text-4xl"
                  : "text-gray-900 text-4xl"
              }`}
            >
              500,000 MMK
            </p>
            {foundAnomalies.has("amount") && (
              <p className="text-xs text-red-600 mt-2 flex items-center justify-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                {anomalies.find((a) => a.id === "amount")?.hint}
              </p>
            )}
          </button>

          {/* Divider */}
          <div className="border-t border-dashed border-gray-200" />

          {/* Transaction Details */}
          <div className="space-y-3">
            {/* Sender */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">From</span>
              <span className="text-sm font-medium">Ma Thida</span>
            </div>

            {/* Receiver */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">To</span>
              <span className="text-sm font-medium">U Kyaw Zin</span>
            </div>

            {/* Date & Time — ANOMALY: future date */}
            <button
              onClick={() => handleAnomalyClick("date")}
              disabled={foundAnomalies.has("date")}
              className={`w-full flex justify-between items-center p-2 rounded-lg transition-all ${
                foundAnomalies.has("date")
                  ? "bg-red-50 border-2 border-red-400"
                  : "hover:bg-gray-50 cursor-pointer border-2 border-transparent"
              }`}
            >
              <span className="text-xs text-gray-500">Date & Time</span>
              {/* RED FLAG: Date is in the future (July 15, 2026) */}
              <span
                className={`text-sm font-medium ${
                  foundAnomalies.has("date") ? "text-red-600" : ""
                }`}
              >
                15/07/2026 14:32
              </span>
            </button>
            {foundAnomalies.has("date") && (
              <p className="text-xs text-red-600 flex items-start gap-1 px-2">
                <AlertTriangle className="h-3 w-3 flex-shrink-0 mt-0.5" />
                {anomalies.find((a) => a.id === "date")?.hint}
              </p>
            )}

            {/* Transaction ID — ANOMALY: too short */}
            <button
              onClick={() => handleAnomalyClick("transaction-id")}
              disabled={foundAnomalies.has("transaction-id")}
              className={`w-full flex justify-between items-center p-2 rounded-lg transition-all ${
                foundAnomalies.has("transaction-id")
                  ? "bg-red-50 border-2 border-red-400"
                  : "hover:bg-gray-50 cursor-pointer border-2 border-transparent"
              }`}
            >
              <span className="text-xs text-gray-500">Transaction ID</span>
              {/* RED FLAG: Only 5 digits instead of 10+ */}
              <span
                className={`text-sm font-mono ${
                  foundAnomalies.has("transaction-id") ? "text-red-600" : ""
                }`}
              >
                84721
              </span>
            </button>
            {foundAnomalies.has("transaction-id") && (
              <p className="text-xs text-red-600 flex items-start gap-1 px-2">
                <AlertTriangle className="h-3 w-3 flex-shrink-0 mt-0.5" />
                {anomalies.find((a) => a.id === "transaction-id")?.hint}
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-dashed border-gray-200" />

          {/* Footer */}
          <div className="text-center">
            <p className="text-xs text-gray-400">
              This is a simulated payment slip for educational purposes.
            </p>
          </div>
        </div>
      </div>

      {/* ─── Game Status & Actions ─────────────────────────────── */}
      <div className="mt-6 space-y-3">
        {/* Success Alert */}
        {gameState === "success" && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3 animate-in slide-in-from-bottom-4">
            <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-800 text-sm">
                You Successfully Spotted the Fake Slip!
              </p>
              <p className="text-xs text-green-700 mt-1">
                You found all 3 red flags: inconsistent amount formatting,
                future date, and unusually short transaction ID. Always
                double-check payment slips before trusting them!
              </p>
            </div>
          </div>
        )}

        {/* Check Slip Button (during gameplay) */}
        {gameState === "playing" && (
          <Button
            onClick={() => {
              if (foundAnomalies.size === anomalies.length) {
                setGameState("success");
              }
            }}
            variant="outline"
            className="w-full"
            disabled={foundAnomalies.size < anomalies.length}
          >
            <Eye className="h-4 w-4 mr-2" />
            {foundAnomalies.size === anomalies.length
              ? "Check Slip"
              : `Find ${anomalies.length - foundAnomalies.size} more red flag${anomalies.length - foundAnomalies.size !== 1 ? "s" : ""}`}
          </Button>
        )}

        {/* Restart Button */}
        {gameState === "success" && (
          <Button onClick={handleRestart} className="w-full">
            <RotateCcw className="h-4 w-4 mr-2" />
            Play Again
          </Button>
        )}
      </div>
    </div>
  );
}
