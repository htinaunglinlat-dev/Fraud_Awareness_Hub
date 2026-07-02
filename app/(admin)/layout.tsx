import Link from "next/link";
import {
  ShieldAlert,
  LayoutDashboard,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";

/**
 * Admin dashboard layout with a sidebar navigation.
 * Provides consistent chrome for all admin pages.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 hidden md:flex flex-col">
        <div className="flex items-center gap-2 mb-8">
          <ShieldAlert className="h-6 w-6 text-red-400" />
          <span className="font-bold text-lg">Admin Panel</span>
        </div>

        <nav className="space-y-1 flex-1">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-800 transition-colors text-sm"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-800 transition-colors text-sm"
          >
            <AlertTriangle className="h-4 w-4" />
            Scam Alerts
          </Link>
        </nav>

        {/* Back to Site */}
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-800 transition-colors text-sm text-gray-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Site
        </Link>
      </aside>

      {/* Mobile Top Bar */}
      <div className="flex-1 flex flex-col">
        <header className="md:hidden bg-gray-900 text-white p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-400" />
            <span className="font-bold">Admin Panel</span>
          </div>
          <Link
            href="/"
            className="text-xs text-gray-400 hover:text-white transition-colors"
          >
            ← Back to Site
          </Link>
        </header>

        {/* Main Content */}
        <main className="flex-1 bg-gray-50">{children}</main>
      </div>
    </div>
  );
}
