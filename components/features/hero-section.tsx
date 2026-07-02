import { AlertTriangle, ShieldCheck } from "lucide-react";
import { hubStats } from "@/lib/data";

/**
 * Hero section displayed at the top of the landing page.
 * Shows an urgent warning banner about trending scams and key stats.
 * Uses responsive grid for stats that stacks on mobile.
 */
export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-red-600 to-red-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        {/* Urgent Warning Banner */}
        <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-8 border border-white/20">
          <AlertTriangle className="h-6 w-6 text-yellow-300 flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="font-semibold text-yellow-300">
              Trending Scam Alert
            </h2>
            <p className="text-sm text-red-100 mt-1">
              Fake KPay APK links are circulating in Viber groups across Yangon
              and Mandalay. Never download apps outside official app stores.
            </p>
          </div>
        </div>

        {/* Main Headline */}
        <div className="flex items-center gap-3 mb-4">
          <ShieldCheck className="h-10 w-10 md:h-12 md:w-12" />
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Digital Fraud Pattern
            <br />
            &amp; Awareness Hub
          </h1>
        </div>

        <p className="text-lg md:text-xl text-red-100 max-w-2xl mb-10">
          Protecting Myanmar communities from digital banking scams. Learn to
          identify Fake APKs, phishing links, and social engineering attacks
          before they steal your money.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {hubStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10"
            >
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-red-200 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
