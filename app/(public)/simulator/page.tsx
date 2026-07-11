import { ScammerChatSimulator } from "@/components/features/scammer-chat-simulator";
import { SimulatorHeroSection } from "./(component)/simulator-hero-section";
import { AnimatedBackground } from "@/components/section/animated-background";

export default function SimulatorPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#09090c]">
      <AnimatedBackground />
      <div className="relative z-10">
        <SimulatorHeroSection />
        <ScammerChatSimulator />
      </div>
    </div>
  );
}
