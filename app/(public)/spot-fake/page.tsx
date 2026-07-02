import { FileSearch } from "lucide-react";
import { SpotTheFakeGame } from "@/components/features/spot-the-fake-game";

/**
 * "Spot the Fake" game page.
 * Displays a realistic-looking KPay payment slip with 3 deliberate
 * anomalies (red flags). Players must click on suspicious fields
 * to identify what's wrong with the slip.
 */
export default function SpotFakePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="max-w-md mx-auto px-4 py-6 text-center">
          <div className="mx-auto mb-3 p-3 bg-orange-50 rounded-full w-fit">
            <FileSearch className="h-7 w-7 text-orange-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Spot the Fake Slip
          </h1>
          <p className="text-gray-500 text-sm max-w-sm mx-auto">
            This payment slip has 3 red flags hidden in it. Can you find them
            all? Click on any field that looks suspicious.
          </p>
        </div>
      </div>

      {/* Game Component */}
      <SpotTheFakeGame />
    </div>
  );
}
