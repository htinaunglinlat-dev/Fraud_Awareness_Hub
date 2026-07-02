import { ShieldAlert, TrendingUp, AlertTriangle, FileText } from "lucide-react";

/**
 * Admin Dashboard page.
 * Placeholder for Phase 2 — currently shows static stats.
 */
export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Scam Types",
            value: "47",
            icon: AlertTriangle,
            color: "text-red-600",
          },
          {
            label: "Active Reports",
            value: "12",
            icon: TrendingUp,
            color: "text-orange-600",
          },
          {
            label: "Articles Published",
            value: "35",
            icon: FileText,
            color: "text-blue-600",
          },
          {
            label: "Game Plays Today",
            value: "1,247",
            icon: ShieldAlert,
            color: "text-green-600",
          },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <p className="text-gray-500">
        Admin features are under development. Content management and analytics
        coming in Phase 2.
      </p>
    </div>
  );
}
