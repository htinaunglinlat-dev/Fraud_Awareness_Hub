import { Gamepad2, ShieldQuestion } from "lucide-react";
import { PhishingGame } from "@/components/features/phishing-game";

/**
 * "Phishing or Not?" game page.
 * Presents users with mock SMS, Viber, and Email messages
 * and asks them to identify whether each is a scam or legitimate.
 * Includes feedback with explanations and red flags.
 */
export default function GamePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="max-w-2xl mx-auto px-4 py-8 text-center">
          <div className="mx-auto mb-4 p-3 bg-red-50 rounded-full w-fit">
            <ShieldQuestion className="h-8 w-8 text-red-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Phishing or Not?
          </h1>
          <p className="text-gray-500 max-w-md mx-auto">
            Test your scam detection skills! Read each message and decide if
            it&apos;s legitimate or a scam. Learn the red flags along the way.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Gamepad2 className="h-5 w-5 text-red-600" />
            <span className="text-sm text-gray-400">
              8 scenarios • Instant feedback • Learn red flags
            </span>
          </div>
        </div>
      </div>

      {/* Game Component */}
      <PhishingGame />
    </div>
  );
}
