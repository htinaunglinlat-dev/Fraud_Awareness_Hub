import { MessageSquareWarning } from "lucide-react";
import { ScammerChatSimulator } from "@/components/features/scammer-chat-simulator";

/**
 * Scammer Chat Simulator page.
 * An interactive role-play game where the user chats with a mock scammer
 * pretending to be from KBZ Bank, asking for an OTP.
 * Teaches users to recognize social engineering tactics.
 */
export default function SimulatorPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="max-w-lg mx-auto px-4 py-6 text-center">
          <div className="mx-auto mb-3 p-3 bg-red-50 rounded-full w-fit">
            <MessageSquareWarning className="h-7 w-7 text-red-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Scammer Chat Simulator
          </h1>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Experience a real scam conversation. A &ldquo;KBZ Bank agent&rdquo;
            will try to steal your OTP. Can you spot the red flags?
          </p>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="p-4">
        <ScammerChatSimulator />
      </div>
    </div>
  );
}
