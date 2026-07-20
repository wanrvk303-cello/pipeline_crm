"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricTileProps {
  label: string;
  value: string;
  change?: number;
  className?: string;
}

export const MetricTile = memo(function MetricTile({ label, value, change, className }: MetricTileProps) {
  return (
    <div className={cn("rounded-lg border bg-white p-6 shadow-sm", className)}>
      <p className="text-sm font-medium text-gray-600">{label}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
      {change !== undefined && (
        <div className="mt-2 flex items-center gap-1">
          {change >= 0 ? (
            <TrendingUp className="h-4 w-4 text-green-600" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-600" />
          )}
          <span
            className={cn(
              "text-sm font-medium",
              change >= 0 ? "text-green-600" : "text-red-600"
            )}
          >
            {change >= 0 ? "+" : ""}
            {change}%
          </span>
        </div>
      )}
    </div>
  );
});
