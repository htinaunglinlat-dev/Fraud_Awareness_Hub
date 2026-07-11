"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import KBZBankPng from "@/public/kbz-bank.png";
import KBZPng from "@/public/kbz.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ReceiptDetail = {
  transactionTime: string;
  transactionNumber: string;
  transactionType: string;
  recipientName: string;
  recipientAccount: string;
  amount: string;
  notes: string;
};

type KBZReceiptProps = {
  receipt?: Partial<ReceiptDetail>;
  className?: string;
};

const defaultReceipt: ReceiptDetail = {
  transactionTime: "13/02/2026 12:58:02",
  transactionNumber: "01004061050884623145",
  transactionType: "Transfer",
  recipientName: "DAW SEINE LU SAN",
  recipientAccount: "(******5130)",
  amount: "-10,000.00 Ks",
  notes: "Payment",
};

const inspectionPoints = [
  {
    id: "amount",
    label: "Payment amount",
    hint: "Check that the amount and currency match what you agreed. A convincing screenshot can still show an edited amount, so confirm it in your own transaction history.",
    hotspot: "top-[68px] right-[42px] left-[42px] h-[58px]",
    marker: "right-1 top-1/2 -translate-y-1/2",
  },
  {
    id: "date",
    label: "Transaction time",
    hint: "Compare the date and time with when the payment was supposedly made. Future dates, old timestamps, or a time that does not match the conversation are warning signs.",
    hotspot: "top-[145px] right-[9px] left-[9px] h-[29px]",
    marker: "right-1 top-1/2 -translate-y-1/2",
  },
  {
    id: "transaction-id",
    label: "Transaction number",
    hint: "A transaction number can be copied from another receipt. Match it against the payment in your own banking app instead of treating the number on a screenshot as proof.",
    hotspot: "top-[176px] right-[9px] left-[9px] h-[29px]",
    marker: "right-1 top-1/2 -translate-y-1/2",
  },
] as const;

type InspectionPointId = (typeof inspectionPoints)[number]["id"];

export function KBZReceipt({ receipt, className }: KBZReceiptProps) {
  const [foundPoints, setFoundPoints] = useState<Set<InspectionPointId>>(
    new Set(),
  );
  const [activePoint, setActivePoint] = useState<InspectionPointId | null>(
    null,
  );

  const data: ReceiptDetail = {
    ...defaultReceipt,
    ...receipt,
  };

  const amountParts = data.amount.match(/^(.*?)(\s+Ks)$/);

  const amountValue = amountParts?.[1] ?? data.amount;
  const currency = amountParts?.[2]?.trim() ?? "";
  const isComplete = foundPoints.size === inspectionPoints.length;
  const activeInspection = inspectionPoints.find(
    (point) => point.id === activePoint,
  );

  const inspectPoint = useCallback((pointId: InspectionPointId) => {
    setFoundPoints((current) => {
      const next = new Set(current);
      next.add(pointId);
      return next;
    });
    setActivePoint(pointId);
  }, []);

  const restart = useCallback(() => {
    setFoundPoints(new Set());
    setActivePoint(null);
  }, []);

  return (
    <main
      className={cn(
        "min-h-screen bg-[#075aa9] px-4 py-12 font-sans text-[#292929]",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[400px]">
        <div className="mb-5 rounded-2xl border border-white/15 bg-white/10 p-4 text-white shadow-lg backdrop-blur-xl">
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10">
              <Search className="size-4" />
            </span>
            <div>
              <p className="text-sm font-bold">Inspect the receipt</p>
              <p className="mt-1 text-xs leading-5 text-blue-100">
                Tap the three highlighted areas to learn what you should verify
                before accepting a payment.
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/15">
              <motion.div
                className="h-full rounded-full bg-linear-to-r from-cyan-300 to-emerald-300"
                animate={{
                  width: `${(foundPoints.size / inspectionPoints.length) * 100}%`,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
              />
            </div>
            <span className="text-xs font-bold tabular-nums">
              {foundPoints.size}/{inspectionPoints.length}
            </span>
          </div>
        </div>

        <section className="relative overflow-hidden rounded-[4px] bg-white shadow-[0_16px_45px_rgba(0,0,0,0.2)]">
          {/* Header */}
          <header className="flex h-[47px] items-center justify-between bg-[#f1f1f1] px-[11px]">
            <Image
              src={KBZBankPng}
              alt="KBZ Bank"
              priority
              className="h-auto w-[88px] object-contain"
            />

            <h1 className="text-[16px] font-bold leading-none tracking-[-0.025em] text-black">
              E-Receipt
            </h1>
          </header>

          {/* Receipt body */}
          <div className="px-[11px] pb-[25px] pt-[29px]">
            {/* Main amount */}
            <div className="flex items-end justify-center">
              <p className="whitespace-nowrap text-[32px] font-normal leading-none tracking-[-0.035em] text-[#292929]">
                {amountValue}
              </p>

              {currency && (
                <span className="mb-[2px] ml-[5px] text-[13px] font-normal leading-none text-[#292929]">
                  {currency}
                </span>
              )}
            </div>

            {/* Transaction details */}
            <div className="mt-[44px] space-y-[13px]">
              <ReceiptRow
                label="Transaction Time"
                value={data.transactionTime}
              />

              <ReceiptRow
                label="Transaction No."
                value={data.transactionNumber}
                valueClassName="text-[11.5px] tracking-[-0.025em]"
              />

              <ReceiptRow
                label="Transaction Type"
                value={data.transactionType}
              />

              <div className="grid grid-cols-[116px_minmax(0,1fr)] items-start gap-[8px]">
                <p className="text-[13px] font-normal leading-[1.25] text-[#9b9b9b]">
                  Transfer To
                </p>

                <div className="text-right text-[12.5px] font-bold leading-[1.22] text-black">
                  <p>{data.recipientName}</p>
                  <p>{data.recipientAccount}</p>
                </div>
              </div>

              <ReceiptRow label="Amount" value={data.amount} />

              <ReceiptRow label="Notes" value={data.notes} />
            </div>
          </div>

          {/* Dashed separator */}
          <div className="relative">
            <div className="mx-[9px] border-t border-dashed border-[#146b9c]" />

            <span
              aria-hidden="true"
              className="absolute left-0 top-1/2 size-[17px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#075aa9]"
            />

            <span
              aria-hidden="true"
              className="absolute right-0 top-1/2 size-[17px] translate-x-1/2 -translate-y-1/2 rounded-full bg-[#075aa9]"
            />
          </div>

          {/* Footer */}
          <footer className="flex h-[76px] items-center justify-between gap-4 px-[13px]">
            <Image
              src={KBZPng}
              alt="KBZPay"
              className="size-[40px] shrink-0 object-contain"
            />

            <p className="text-right text-[13px] font-bold leading-[1.2] text-black">
              Thank you for using KBZPay!
            </p>
          </footer>

          {/* Interaction is layered over the receipt; its markup stays intact. */}
          {inspectionPoints.map((point) => {
            const isFound = foundPoints.has(point.id);

            return (
              <button
                key={point.id}
                type="button"
                aria-label={`Inspect ${point.label}`}
                aria-pressed={isFound}
                onClick={() => inspectPoint(point.id)}
                className={cn(
                  "group absolute z-10 rounded-md bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70",
                  point.hotspot,
                )}
              >
                <span
                  className={cn(
                    "absolute size-3 rounded-full shadow-sm ring-2 ring-white/90 transition-transform group-hover:scale-125",
                    point.marker,
                    isFound ? "bg-emerald-500" : "bg-amber-500",
                  )}
                />
              </button>
            );
          })}
        </section>

        <AnimatePresence mode="wait">
          {activeInspection && !isComplete && (
            <motion.aside
              key={activeInspection.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-4 rounded-2xl border border-amber-300/30 bg-[#063f78]/90 p-4 text-white shadow-xl backdrop-blur-xl"
              aria-live="polite"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-300" />
                <div>
                  <p className="text-sm font-bold">
                    {activeInspection.label}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-blue-100">
                    {activeInspection.hint}
                  </p>
                </div>
              </div>
            </motion.aside>
          )}

          {isComplete && (
            <motion.aside
              key="complete"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-4 rounded-2xl border border-emerald-300/30 bg-emerald-950/80 p-4 text-white shadow-xl backdrop-blur-xl"
              aria-live="polite"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-300" />
                <div>
                  <p className="text-sm font-bold">Receipt check complete</p>
                  <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                    You inspected the amount, timestamp, and transaction number.
                    Always confirm the final payment inside your own banking app.
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={restart}
                className="mt-4 w-full rounded-xl bg-white text-emerald-900 hover:bg-emerald-50"
              >
                <RotateCcw className="size-4" />
                Inspect again
              </Button>
            </motion.aside>
          )}
        </AnimatePresence>

        <p className="mt-[22px] text-[10.5px] font-normal leading-[1.4] text-white">
          The e-receipt only means you already paid for the merchant. You need
          to confirm the final transaction status with merchant.
        </p>
      </div>
    </main>
  );
}

type ReceiptRowProps = {
  label: string;
  value: string;
  valueClassName?: string;
};

function ReceiptRow({ label, value, valueClassName }: ReceiptRowProps) {
  return (
    <div className="grid grid-cols-[116px_minmax(0,1fr)] items-start gap-[8px]">
      <p className="text-[13px] font-normal leading-[1.25] text-[#9b9b9b]">
        {label}
      </p>

      <p
        className={cn(
          "min-w-0 text-right text-[12.5px] font-bold leading-[1.25] text-black tabular-nums",
          valueClassName,
        )}
      >
        {value}
      </p>
    </div>
  );
}
