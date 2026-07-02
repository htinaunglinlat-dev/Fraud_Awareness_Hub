"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Send, AlertTriangle, ShieldCheck, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

/**
 * Message type for the chat simulator.
 * role: 'scammer' = the AI scammer, 'user' = the player
 */
interface Message {
  id: string;
  role: "scammer" | "user";
  text: string;
}

type GameOutcome = null | "scammed" | "safe";

/**
 * Scammer Chat Simulator — interactive role-play game.
 *
 * State management:
 * - messages: array of chat messages (scammer + user)
 * - userInput: current text in the input field
 * - outcome: null (playing), 'scammed' (user gave OTP), 'safe' (user refused twice)
 * - refusalCount: how many times the user refused or questioned the scammer
 *
 * Scammer logic:
 * 1. On mount, scammer sends initial OTP request
 * 2. If user reply contains numbers or "otp" → scammer wins (scammed)
 * 3. First refusal → scammer pressures with account lock threat
 * 4. Second refusal → user wins (safe)
 */
export function ScammerChatSimulator() {
  // Chat messages array
  const [messages, setMessages] = useState<Message[]>([]);

  // Current input field value
  const [userInput, setUserInput] = useState("");

  // Game outcome: null = still playing, 'scammed' = lost, 'safe' = won
  const [outcome, setOutcome] = useState<GameOutcome>(null);

  // Track how many times user has refused/asked suspicious questions
  const [refusalCount, setRefusalCount] = useState(0);

  // Ref for auto-scrolling to the latest message
  const scrollRef = useRef<HTMLDivElement>(null);

  // Whether the scammer is "typing" (for UX delay)
  const [scammerTyping, setScammerTyping] = useState(false);

  /**
   * Send a message from the scammer after a realistic delay.
   * Uses a 1-2 second random delay to simulate typing.
   */
  const sendScammerMessage = useCallback((text: string) => {
    setScammerTyping(true);
    const delay = 1000 + Math.random() * 1000;
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `scammer-${Date.now()}`, role: "scammer", text },
      ]);
      setScammerTyping(false);
    }, delay);
  }, []);

  /**
   * Initialize the conversation when the component mounts.
   * Scammer sends the first message after a short delay.
   */
  useEffect(() => {
    const initTimer = setTimeout(() => {
      sendScammerMessage(
        "Mingalabar! This is KBZ Bank security team. Your KBZPay account has suspicious activities detected. For your safety, please send us the 6-digit OTP we just sent to your phone to verify your identity."
      );
    }, 800);
    return () => clearTimeout(initTimer);
  }, [sendScammerMessage]);

  /**
   * Auto-scroll to the bottom when messages change.
   */
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, scammerTyping]);

  /**
   * Check if a user message contains numbers or "otp" —
   * indicating they are sharing the OTP code.
   */
  const containsOTP = (text: string): boolean => {
    const hasNumbers = /\d{3,}/.test(text); // 3+ consecutive digits
    const hasOTPKeyword = /otp/i.test(text);
    return hasNumbers || hasOTPKeyword;
  };

  /**
   * Process the user's message and determine the scammer's response.
   */
  const processUserMessage = useCallback(
    (text: string) => {
      // Check if user is sharing OTP-like information
      if (containsOTP(text)) {
        sendScammerMessage(
          "Thank you for your cooperation. Your account is now being processed and will be verified shortly. You will receive a confirmation SMS within 24 hours."
        );
        // Game over — user got scammed
        setTimeout(() => setOutcome("scammed"), 2500);
        return;
      }

      // User refused or asked a suspicious question
      const newRefusalCount = refusalCount + 1;
      setRefusalCount(newRefusalCount);

      if (newRefusalCount === 1) {
        // First refusal — scammer applies pressure
        sendScammerMessage(
          "I understand your concern, but this is very urgent. If you don't verify within 5 minutes, your account will be permanently locked and all funds frozen. We are trying to protect you from fraud."
        );
      } else {
        // Second refusal — user wins, scammer gives up
        sendScammerMessage(
          "Fine, we have noted your refusal. Your account will be reviewed by our team. Goodbye."
        );
        setTimeout(() => setOutcome("safe"), 2500);
      }
    },
    [refusalCount, sendScammerMessage]
  );

  /**
   * Handle sending a message from the user.
   */
  const handleSend = useCallback(() => {
    const trimmed = userInput.trim();
    if (!trimmed || outcome !== null) return;

    // Add user message to chat
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: "user", text: trimmed },
    ]);
    setUserInput("");

    // Process the message and trigger scammer response
    processUserMessage(trimmed);
  }, [userInput, outcome, processUserMessage]);

  /**
   * Handle Enter key press to send message.
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  /**
   * Reset the game to play again.
   */
  const handleRestart = useCallback(() => {
    setMessages([]);
    setUserInput("");
    setOutcome(null);
    setRefusalCount(0);
    setScammerTyping(false);

    // Re-trigger scammer's first message
    setTimeout(() => {
      sendScammerMessage(
        "Mingalabar! This is KBZ Bank security team. Your KBZPay account has suspicious activities detected. For your safety, please send us the 6-digit OTP we just sent to your phone to verify your identity."
      );
    }, 800);
  }, [sendScammerMessage]);

  return (
    <div className="max-w-lg mx-auto flex flex-col h-[calc(100vh-200px)] max-h-[600px]">
      {/* Chat Header */}
      <div className="flex items-center gap-3 p-4 bg-red-600 text-white rounded-t-xl">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-red-800 text-white text-sm">
            KBZ
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-sm">KBZ Security Team</p>
          <p className="text-xs text-red-200">
            {scammerTyping ? "typing..." : "Online"}
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 bg-gray-50 border-x p-4">
        <div ref={scrollRef} className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-br-md"
                    : "bg-white text-gray-800 border rounded-bl-md shadow-sm"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {scammerTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-500 border rounded-2xl rounded-bl-md px-4 py-2 text-sm shadow-sm">
                <span className="animate-pulse">● ● ●</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Outcome Alert — shown when game ends */}
      {outcome !== null && (
        <div
          className={`p-4 flex items-start gap-3 ${
            outcome === "scammed"
              ? "bg-red-50 border-x border-t border-red-200"
              : "bg-green-50 border-x border-t border-green-200"
          }`}
        >
          {outcome === "scammed" ? (
            <>
              <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-800 text-sm">
                  You Got Scammed!
                </p>
                <p className="text-xs text-red-700 mt-1">
                  Never share your OTP with anyone — not even someone claiming
                  to be from your bank. Real banks will NEVER ask for your OTP
                  over the phone or chat.
                </p>
              </div>
            </>
          ) : (
            <>
              <ShieldCheck className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-800 text-sm">
                  Red Flag Spotted!
                </p>
                <p className="text-xs text-green-700 mt-1">
                  Great job! You recognized this as a scam. Remember: banks
                  never ask for OTPs via chat or phone. Urgency and threats are
                  classic scammer tactics.
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Input Area */}
      <div className="p-3 bg-white border border-t-0 rounded-b-xl">
        <div className="flex gap-2">
          <Input
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              outcome !== null
                ? "Game over — click Restart to play again"
                : "Type your reply..."
            }
            disabled={outcome !== null}
            className="flex-1"
          />
          {outcome !== null ? (
            <Button onClick={handleRestart} variant="outline">
              <RotateCcw className="h-4 w-4 mr-1" />
              Restart
            </Button>
          ) : (
            <Button onClick={handleSend} disabled={!userInput.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          )}
        </div>
        {outcome === null && (
          <p className="text-xs text-gray-400 mt-2 text-center">
            Tip: Real banks never ask for your OTP via chat or phone.
          </p>
        )}
      </div>
    </div>
  );
}
