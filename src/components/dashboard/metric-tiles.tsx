"use client";

import { MetricTile } from "@/components/shared/metric-tile";
import { formatCurrency, formatPercent } from "@/lib/utils";

interface MetricTilesProps {
  totalPipelineValue: number;
  dealsWonThisMonth: number;
  winRate: number;
  activeDeals: number;
}

export function MetricTiles({
  totalPipelineValue,
  dealsWonThisMonth,
  winRate,
  activeDeals,
}: MetricTilesProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricTile
        label="Total Pipeline Value"
        value={formatCurrency(totalPipelineValue)}
      />
      <MetricTile
        label="Deals Won This Month"
        value={dealsWonThisMonth.toString()}
      />
      <MetricTile label="Win Rate" value={formatPercent(winRate)} />
      <MetricTile label="Active Deals" value={activeDeals.toString()} />
    </div>
  );
}
