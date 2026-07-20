"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { useAuth } from "@/app/providers";
import { MetricTiles } from "@/components/dashboard/metric-tiles";
import { RecentDeals } from "@/components/dashboard/recent-deals";
import { RepBreakdown } from "@/components/dashboard/rep-breakdown";
import type { Deal, User } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDeals() {
      const supabase = createBrowserClient();
      const { data } = await supabase
        .from("deals")
        .select("*, contact:contacts(*)");
      if (data) setDeals(data);
      setLoading(false);
    }
    fetchDeals();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  const isManager = user?.role === "manager";
  const filteredDeals = isManager
    ? deals
    : deals.filter((d) => d.owner_id === user?.id);

  // Calculate metrics
  const activeDeals = filteredDeals.filter(
    (d) => d.stage !== "won" && d.stage !== "lost"
  );
  const totalPipelineValue = activeDeals.reduce((sum, d) => sum + d.value, 0);

  const now = new Date();
  const dealsWonThisMonth = filteredDeals.filter(
    (d) =>
      d.stage === "won" &&
      new Date(d.updated_at).getMonth() === now.getMonth() &&
      new Date(d.updated_at).getFullYear() === now.getFullYear()
  ).length;

  const wonDeals = filteredDeals.filter((d) => d.stage === "won").length;
  const lostDeals = filteredDeals.filter((d) => d.stage === "lost").length;
  const winRate =
    wonDeals + lostDeals > 0
      ? Math.round((wonDeals / (wonDeals + lostDeals)) * 100)
      : 0;

  // Rep breakdown (manager only)
  const repBreakdown = isManager
    ? Object.values(
        filteredDeals.reduce(
          (acc, deal) => {
            const ownerId = deal.owner_id;
            if (!acc[ownerId]) {
              acc[ownerId] = {
                name: `Rep ${ownerId.slice(0, 8)}`,
                dealCount: 0,
                totalValue: 0,
              };
            }
            acc[ownerId].dealCount++;
            acc[ownerId].totalValue += deal.value;
            return acc;
          },
          {} as Record<string, { name: string; dealCount: number; totalValue: number }>
        )
      )
    : [];

  const recentDeals = [...filteredDeals]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .slice(0, 10);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          {isManager ? "Overview of all pipeline activity" : "Your pipeline overview"}
        </p>
      </div>

      <MetricTiles
        totalPipelineValue={totalPipelineValue}
        dealsWonThisMonth={dealsWonThisMonth}
        winRate={winRate}
        activeDeals={activeDeals.length}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentDeals deals={recentDeals} />
        </div>
        <div>
          <RepBreakdown reps={repBreakdown} />
        </div>
      </div>
    </div>
  );
}
