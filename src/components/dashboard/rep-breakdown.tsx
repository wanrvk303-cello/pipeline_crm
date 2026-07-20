"use client";

import { formatCurrency } from "@/lib/utils";

interface RepBreakdownProps {
  reps: Array<{
    name: string;
    dealCount: number;
    totalValue: number;
  }>;
}

export function RepBreakdown({ reps }: RepBreakdownProps) {
  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Rep Breakdown</h2>
      <div className="rounded-lg border bg-white shadow-sm">
        <div className="divide-y divide-gray-200">
          {reps.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-gray-500">
              No rep data available
            </div>
          ) : (
            reps.map((rep) => (
              <div key={rep.name} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white">
                    {rep.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-900">{rep.name}</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-sm text-gray-500">
                    {rep.dealCount} {rep.dealCount === 1 ? "deal" : "deals"}
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(rep.totalValue)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
