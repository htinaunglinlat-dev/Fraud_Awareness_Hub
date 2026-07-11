import { AwarenessGamesSection } from "@/components/features/awareness-games-section";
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

      <AwarenessGamesSection />

      <ScamPatternsGrid />
    </>
  );
}
