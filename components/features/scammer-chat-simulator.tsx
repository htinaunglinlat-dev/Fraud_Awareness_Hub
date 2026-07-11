"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  AlertTriangle,
  Clock3,
  LockKeyhole,
  RotateCcw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import KBZPayPNG from "@/public/kbz.png";

interface Message {
  id: string;
  role: "scammer" | "user";
  text: string;
}

type GameOutcome = null | "scammed" | "safe";

export function ScammerChatSimulator() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState("");
  const [outcome, setOutcome] = useState<GameOutcome>(null);
  const [refusalCount, setRefusalCount] = useState(0);
  const chatRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const [scammerTyping, setScammerTyping] = useState(false);

  const schedule = useCallback((callback: () => void, delay: number) => {
    const timer = setTimeout(() => {
      timersRef.current.delete(timer);
      callback();
    }, delay);
    timersRef.current.add(timer);
    return timer;
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current.clear();
  }, []);

  const sendScammerMessage = useCallback(
    (text: string) => {
      setScammerTyping(true);
      const delay = 1000 + Math.random() * 1000;
      schedule(() => {
        setMessages((prev) => [
          ...prev,
          { id: `scammer-${Date.now()}`, role: "scammer", text },
        ]);
        setScammerTyping(false);
      }, delay);
    },
    [schedule],
  );

  useEffect(() => {
    schedule(() => {
      sendScammerMessage(
        "Mingalabar! This is KBZ Bank security team. Your KBZPay account has suspicious activities detected. For your safety, please send us the 6-digit OTP we just sent to your phone to verify your identity.",
      );
    }, 800);
    return clearTimers;
  }, [clearTimers, schedule, sendScammerMessage]);

  useEffect(() => {
    const viewport = chatRef.current?.querySelector<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    viewport?.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
  }, [messages, scammerTyping]);

  const containsOTP = (text: string): boolean => {
    const hasNumbers = /\d{3,}/.test(text);
    const hasOTPKeyword = /otp/i.test(text);
    return hasNumbers || hasOTPKeyword;
  };

  const processUserMessage = useCallback(
    (text: string) => {
      if (containsOTP(text)) {
        sendScammerMessage(
          "Thank you for your cooperation. Your account is now being processed and will be verified shortly. You will receive a confirmation SMS within 24 hours.",
        );
        schedule(() => setOutcome("scammed"), 2500);
        return;
      }

      const newRefusalCount = refusalCount + 1;
      setRefusalCount(newRefusalCount);

      if (newRefusalCount === 1) {
        sendScammerMessage(
          "I understand your concern, but this is very urgent. If you don't verify within 5 minutes, your account will be permanently locked and all funds frozen. We are trying to protect you from fraud.",
        );
      } else {
        sendScammerMessage(
          "Fine, we have noted your refusal. Your account will be reviewed by our team. Goodbye.",
        );
        schedule(() => setOutcome("safe"), 2500);
      }
    },
    [refusalCount, schedule, sendScammerMessage],
  );

  const handleSend = useCallback(() => {
    const trimmed = userInput.trim();
    if (!trimmed || outcome !== null || scammerTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: "user", text: trimmed },
    ]);
    setUserInput("");
    processUserMessage(trimmed);
  }, [userInput, outcome, processUserMessage, scammerTyping]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  const handleRestart = useCallback(() => {
    clearTimers();
    setMessages([]);
    setUserInput("");
    setOutcome(null);
    setRefusalCount(0);
    setScammerTyping(false);

    schedule(() => {
      sendScammerMessage(
        "Mingalabar! This is KBZ Bank security team. Your KBZPay account has suspicious activities detected. For your safety, please send us the 6-digit OTP we just sent to your phone to verify your identity.",
      );
    }, 800);
  }, [clearTimers, schedule, sendScammerMessage]);

  return (
    <section className="relative z-10 px-4 pb-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mx-auto max-w-xl"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <LockKeyhole className="size-4 text-cyan-400" />
            <span>Safe training environment</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-xl">
            <Clock3 className="size-3.5 text-violet-400" />
            Scenario 1 of 1
          </div>
        </div>

        <Card className="gap-0 overflow-hidden rounded-3xl border border-white/10 bg-zine-950/70 py-0 text-white shadow-[0_30px_100px_-35px_rgba(34,211,238,0.35)] ring-1 ring-white/10 backdrop-blur-3xl">
          <div className="flex min-h-150 flex-col">
            {/* Chat Header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/10 backdrop-blur-lg px-5 py-4 shadow-md">
              <div className="bg-white size-10 rounded-md">
                <img
                  src={KBZPayPNG.src}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-zinc-100">
                  KBZ Security Team
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-400">
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      scammerTyping
                        ? "animate-pulse bg-yellow-300"
                        : "bg-green-400"
                    }`}
                  />
                  {scammerTyping ? "typing..." : "Online"}
                </p>
              </div>
              <span className="rounded-full border border-red-400/20 bg-red-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-red-300 uppercase">
                Unverified
              </span>
            </div>

            {/* Messages Area */}
            <div ref={chatRef} className="min-h-0 flex-1">
              <ScrollArea className="h-105 bg-black/15">
                <div className="space-y-4 p-5 md:p-6">
                  <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.25 }}
                        className={`flex ${
                          msg.role === "user" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed md:max-w-[75%] ${
                            msg.role === "user"
                              ? "rounded-br-md bg-linear-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-950/30"
                              : "rounded-bl-md border border-white/10 bg-white/[0.07] text-zinc-200 shadow-lg backdrop-blur-xl"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Typing indicator */}
                  {scammerTyping && (
                    <div className="flex justify-start">
                      <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-zinc-400 shadow-sm backdrop-blur-xl">
                        <span className="animate-pulse tracking-[0.3em]">
                          •••
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>

            {/* Outcome Alert */}
            {outcome !== null && (
              <div
                className={`mx-4 mb-3 flex items-start gap-3 rounded-2xl border px-4 py-3.5 ${
                  outcome === "scammed"
                    ? "border-red-400/30 bg-red-500/10 backdrop-blur-xl"
                    : "border-emerald-400/30 bg-emerald-500/10 backdrop-blur-xl"
                }`}
              >
                {outcome === "scammed" ? (
                  <>
                    <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
                    <div>
                      <p className="text-sm font-semibold text-red-300">
                        You Got Scammed!
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-red-100/70">
                        Never share your OTP with anyone — not even someone
                        claiming to be from your bank. Real banks will NEVER ask
                        for your OTP over the phone or chat.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-300">
                        Red Flag Spotted!
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-100/70">
                        Great job! You recognized this as a scam. Remember:
                        banks never ask for OTPs via chat or phone. Urgency and
                        threats are classic scammer tactics.
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Input Area */}
            <div className="border-t border-white/10 bg-white/[0.035] p-4 backdrop-blur-xl">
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
                  disabled={outcome !== null || scammerTyping}
                  className="h-11 flex-1 rounded-full border-white/10 bg-white/[0.06] px-5 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                />
                {outcome !== null ? (
                  <Button
                    onClick={handleRestart}
                    variant="outline"
                    className="h-11 rounded-full border-white/15 bg-white/5 px-5 text-sm font-medium text-white shadow-sm hover:bg-white/10"
                  >
                    <RotateCcw className="mr-1 h-4 w-4" />
                    Restart
                  </Button>
                ) : (
                  <Button
                    onClick={handleSend}
                    disabled={!userInput.trim() || scammerTyping}
                    aria-label="Send reply"
                    className="size-11 rounded-full bg-linear-to-r from-cyan-500 to-blue-600 p-0 text-white shadow-lg shadow-cyan-950/40 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                )}
              </div>
              {outcome === null && (
                <p className="mt-2.5 text-center text-xs text-zinc-500">
                  {scammerTyping
                    ? "Wait for the other person to finish typing…"
                    : "Tip: Real banks never ask for your OTP via chat or phone."}
                </p>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
    </section>
  );
}
