import Link from "next/link";
import { MessageSquareWarning, Gamepad2, FileSearch } from "lucide-react";
import { HeroSection } from "@/components/features/hero-section";
import { ScamPatternsGrid } from "@/components/features/scam-patterns-grid";

/**
 * Landing page for the Fraud Awareness Hub.
 * Composes the Hero Section (urgent warning + stats),
 * the Scam Patterns Grid (filterable card grid),
 * and a CTA section linking to both games.
 */
export default function PublicHomePage() {
  return (
    <>
      <HeroSection />

      {/* Games CTA Section */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          Test Your Awareness
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {/* Phishing or Not? Game */}
          <Link
            href="/game"
            className="group flex items-center gap-4 p-5 bg-white rounded-xl border-2 hover:border-red-400 hover:shadow-lg transition-all"
          >
            <div className="p-3 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
              <Gamepad2 className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Phishing or Not?</h3>
              <p className="text-sm text-gray-500">
                Identify scam messages in this quiz game
              </p>
            </div>
          </Link>

          {/* Scammer Chat Simulator */}
          <Link
            href="/simulator"
            className="group flex items-center gap-4 p-5 bg-white rounded-xl border-2 hover:border-purple-400 hover:shadow-lg transition-all"
          >
            <div className="p-3 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors">
              <MessageSquareWarning className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">
                Play: Scammer Chat Simulator
              </h3>
              <p className="text-sm text-gray-500">
                Role-play a real OTP scam conversation
              </p>
            </div>
          </Link>

          {/* Spot the Fake Slip */}
          <Link
            href="/spot-fake"
            className="group flex items-center gap-4 p-5 bg-white rounded-xl border-2 hover:border-orange-400 hover:shadow-lg transition-all"
          >
            <div className="p-3 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition-colors">
              <FileSearch className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">
                Play: Spot the Fake Slip
              </h3>
              <p className="text-sm text-gray-500">
                Find 3 red flags in a fake payment slip
              </p>
            </div>
          </Link>
        </div>
      </section>

      <ScamPatternsGrid />
    </>
  );
}
