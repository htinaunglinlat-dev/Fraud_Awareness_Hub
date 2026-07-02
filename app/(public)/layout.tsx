import Link from "next/link";
import { ShieldAlert, Gamepad2, MessageSquareWarning, FileSearch } from "lucide-react";

/**
 * Public-facing layout with a simple header and footer.
 * All public pages (landing, game) share this chrome.
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <ShieldAlert className="h-6 w-6 text-red-600" />
            <span>Fraud Awareness Hub</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm font-medium hover:text-red-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/simulator"
              className="flex items-center gap-1 text-sm font-medium hover:text-purple-600 transition-colors"
            >
              <MessageSquareWarning className="h-4 w-4" />
              Chat Sim
            </Link>
            <Link
              href="/spot-fake"
              className="flex items-center gap-1 text-sm font-medium hover:text-orange-600 transition-colors"
            >
              <FileSearch className="h-4 w-4" />
              Spot Fake
            </Link>
            <Link
              href="/game"
              className="flex items-center gap-1 text-sm font-medium bg-red-600 text-white px-3 py-1.5 rounded-md hover:bg-red-700 transition-colors"
            >
              <Gamepad2 className="h-4 w-4" />
              Play Game
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Digital Fraud Pattern &amp;
            Awareness Hub. For educational purposes only.
          </p>
          <p className="mt-1">
            Protecting Myanmar communities from digital banking scams.
          </p>
          <Link
            href="/dashboard"
            className="inline-block mt-3 text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Admin Login
          </Link>
        </div>
      </footer>
    </div>
  );
}
