import Link from "next/link";
import {
  ArrowUpRight,
  Gamepad2,
  LockKeyhole,
  MessageSquareWarning,
  ShieldAlert,
} from "lucide-react";

const footerLinks = [
  { href: "/game", label: "Phishing quiz", icon: Gamepad2 },
  {
    href: "/simulator",
    label: "Chat simulator",
    icon: MessageSquareWarning,
  },
  { href: "/spot-fake", label: "Spot a fake slip", icon: LockKeyhole },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-linear-to-r from-blue-950/95 via-zinc-950/95 to-slate-950/95 text-zinc-300">
      <div
        aria-hidden="true"
        className="absolute -top-24 left-[8%] size-64 rounded-full bg-orange-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 bottom-0 size-72 rounded-full bg-violet-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-7 md:pt-16">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div className="max-w-md">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl border border-orange-400/20 bg-orange-500/10 text-orange-400 shadow-inner shadow-orange-400/10 transition group-hover:bg-orange-500/15">
                <ShieldAlert className="size-5" />
              </span>
              <span className="bg-linear-to-r from-orange-300 via-orange-400 to-red-400 bg-clip-text text-lg font-bold tracking-tight text-transparent">
                Fraud Awareness Hub
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-zinc-400">
              Practical tools that help Myanmar communities recognise digital
              banking scams before money or personal information is lost.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-200 uppercase">
              Practise safely
            </h2>
            <nav aria-label="Footer navigation" className="mt-4 space-y-3">
              {footerLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex w-fit items-center gap-2.5 text-sm text-zinc-400 transition hover:text-white"
                  >
                    <Icon className="size-4 text-zinc-600 transition group-hover:text-orange-400" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-200 uppercase">
              Remember
            </h2>
            <div className="mt-4 rounded-2xl border border-emerald-400 bg-emerald-500/10 backdrop-blur-md p-4">
              <div className="flex gap-3">
                <LockKeyhole className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                <p className="text-sm leading-6 text-emerald-300/80">
                  A legitimate bank will never ask for your OTP, PIN, or
                  password through chat or phone.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Digital Fraud Pattern &amp;
            Awareness Hub. Educational use only.
          </p>
          <Link
            href="/dashboard"
            className="group inline-flex w-fit items-center gap-1.5 transition hover:text-zinc-300"
          >
            Admin access
            <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
