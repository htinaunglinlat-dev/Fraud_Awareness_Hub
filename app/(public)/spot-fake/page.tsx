import { SpotFakeHeroSection } from "./(component)/spot-fake-hero-section";
import { KBZReceipt } from "./(component)/kbz-receipt";

/**
 * "Spot the Fake" game page.
 * Displays a realistic-looking KPay payment slip with 3 deliberate
 * anomalies (red flags). Players must click on suspicious fields
 * to identify what's wrong with the slip.
 */
export default function SpotFakePage() {
  return (
    <>
      <SpotFakeHeroSection />

      <KBZReceipt />
    </>
  );
}
