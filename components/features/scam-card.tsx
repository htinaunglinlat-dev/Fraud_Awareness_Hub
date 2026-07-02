"use client";

import { useState } from "react";
import {
  Download,
  Link,
  Phone,
  Users,
  Package,
  Landmark,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ScamPattern } from "@/lib/data";

// Map icon string names to Lucide components
const iconMap: Record<string, React.ElementType> = {
  download: Download,
  link: Link,
  phone: Phone,
  users: Users,
  package: Package,
  landmark: Landmark,
};

// Color classes for each scam category badge
const categoryColors: Record<string, string> = {
  "Fake APK": "bg-orange-100 text-orange-800",
  "Phishing Link": "bg-blue-100 text-blue-800",
  "Social Engineering": "bg-purple-100 text-purple-800",
};

/**
 * Individual scam pattern card with expandable details.
 * Shows title, category badge, description, and an expandable
 * section with red flags and an example message.
 */
export function ScamCard({ pattern }: { pattern: ScamPattern }) {
  // State: whether the red flags section is expanded
  const [isExpanded, setIsExpanded] = useState(false);

  const Icon = iconMap[pattern.icon] || AlertTriangle;

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-50 rounded-lg">
              <Icon className="h-5 w-5 text-red-600" />
            </div>
            <CardTitle className="text-lg">{pattern.title}</CardTitle>
          </div>
          <Badge
            variant="secondary"
            className={categoryColors[pattern.category] || ""}
          >
            {pattern.category}
          </Badge>
        </div>
        <CardDescription className="text-sm">
          {pattern.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-end">
        {/* Expandable Red Flags Section */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
        >
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
          {isExpanded ? "Hide" : "View"} Red Flags
        </button>

        {isExpanded && (
          <div className="mt-3 space-y-3 animate-in slide-in-from-top-2">
            {/* Red Flags List */}
            <div className="bg-red-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-red-800 mb-2">
                Red Flags:
              </p>
              <ul className="space-y-1">
                {pattern.redFlags.map((flag, i) => (
                  <li
                    key={i}
                    className="text-xs text-red-700 flex items-start gap-1"
                  >
                    <span className="text-red-500 mt-0.5">•</span>
                    {flag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Example Message */}
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-600 mb-1">
                Example:
              </p>
              <p className="text-xs text-gray-700 italic">
                &ldquo;{pattern.example}&rdquo;
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
