"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileSearch,
  Gamepad2,
  Home,
  Menu,
  MessageSquareWarning,
  ShieldAlert,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "Chat Sim",
    href: "/simulator",
    icon: MessageSquareWarning,
  },
  {
    label: "Spot Fake",
    href: "/spot-fake",
    icon: FileSearch,
  },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 p-3 sm:px-5">
      <nav className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/15 bg-linear-to-r from-slate-950/70 via-zinc-900/70 to-indigo-950/70 shadow-[0_18px_55px_-18px_rgba(0,0,0,0.75)] ring-1 ring-black/10 backdrop-blur-2xl backdrop-saturate-150">
        {/* Decorative glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 size-48 rounded-full bg-orange-500/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-48 rounded-full bg-indigo-500/15 blur-3xl"
        />

        <div className="relative flex h-16 items-center justify-between px-4 sm:px-5">
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="group flex min-w-0 items-center gap-3"
          >
            <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-orange-400/30 bg-orange-500/15 text-orange-300 shadow-inner shadow-orange-400/10 transition duration-300 group-hover:border-orange-400/50 group-hover:bg-orange-500/20">
              <ShieldAlert className="size-5" />

              <span className="absolute inset-x-1 bottom-0 h-px bg-linear-to-r from-transparent via-orange-400/80 to-transparent" />
            </span>

            <span className="min-w-0">
              <span className="block truncate bg-linear-to-r from-orange-200 via-orange-400 to-red-400 bg-clip-text text-base font-bold tracking-tight text-transparent sm:text-lg">
                Fraud Awareness Hub
              </span>

              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400 sm:block">
                Learn · Detect · Prevent
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 rounded-xl border border-white/10 bg-black/20 p-1 shadow-inner md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition duration-200",
                    isActive
                      ? "bg-white/15 text-white shadow-sm"
                      : "text-zinc-300 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4 transition-colors",
                      isActive
                        ? "text-orange-300"
                        : "text-zinc-400 group-hover:text-white",
                    )}
                  />

                  {item.label}

                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-1 h-px bg-linear-to-r from-transparent via-orange-400 to-transparent" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop CTA */}
            <Link
              href="/game"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-orange-500 via-orange-600 to-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/40 transition duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-xl hover:shadow-orange-950/50 active:translate-y-0 active:scale-[0.98] sm:flex"
            >
              <span className="absolute inset-0 -translate-x-[120%] bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

              <Gamepad2 className="relative size-4" />
              <span className="relative">Play Game</span>
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
              className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-zinc-100 transition hover:border-orange-400/40 hover:bg-orange-500/15 hover:text-orange-200 md:hidden"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          className={cn(
            "relative grid transition-[grid-template-rows] duration-300 md:hidden",
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="border-t border-white/10 bg-black/10 p-3">
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border px-3.5 py-3 text-sm font-medium transition",
                        isActive
                          ? "border-orange-400/25 bg-orange-500/15 text-orange-100"
                          : "border-transparent text-zinc-300 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-4",
                          isActive ? "text-orange-300" : "text-zinc-400",
                        )}
                      />

                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <Link
                href="/game"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-orange-500 via-orange-600 to-red-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/40 transition hover:brightness-110 active:scale-[0.98]"
              >
                <Gamepad2 className="size-4" />
                Play Game
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
