import { ShieldAlert } from "lucide-react";

/**
 * Admin dashboard layout.
 * Placeholder for future admin features (content management, analytics).
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 hidden md:block">
        <div className="flex items-center gap-2 mb-8">
          <ShieldAlert className="h-6 w-6 text-red-400" />
          <span className="font-bold text-lg">Admin Panel</span>
        </div>
        <nav className="space-y-2">
          <a
            href="/"
            className="block px-3 py-2 rounded-md hover:bg-gray-800 transition-colors"
          >
            Dashboard
          </a>
          <a
            href="/"
            className="block px-3 py-2 rounded-md hover:bg-gray-800 transition-colors"
          >
            Scam Patterns
          </a>
          <a
            href="/"
            className="block px-3 py-2 rounded-md hover:bg-gray-800 transition-colors"
          >
            Reports
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50">{children}</main>
    </div>
  );
}
