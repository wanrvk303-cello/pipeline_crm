"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { useAuth } from "@/app/providers";
import { PipelineBoard } from "@/components/pipeline/pipeline-board";
import { Plus } from "lucide-react";
import type { Deal } from "@/types";

export default function PipelinePage() {
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDeals() {
      const supabase = createBrowserClient();
      const { data } = await supabase
        .from("deals")
        .select("*, contact:contacts(*), owner:auth.users(id, raw_user_meta_data)")
        .order("created_at", { ascending: false });

      if (data) {
        const dealsWithOwner = data.map((deal) => ({
          ...deal,
          owner: deal.owner?.raw_user_meta_data
            ? {
                id: deal.owner.id,
                full_name: deal.owner.raw_user_meta_data.full_name || "",
                email: "",
                role: deal.owner.raw_user_meta_data.role || "rep",
              }
            : undefined,
        }));
        setDeals(dealsWithOwner as Deal[]);
      }
      setLoading(false);
    }
    fetchDeals();
  }, []);

  const handleDealUpdate = (updatedDeal: Deal) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === updatedDeal.id ? updatedDeal : d))
    );
  };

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pipeline</h1>
          <p className="text-gray-600">
            {isManager ? "Manage all deals across the team" : "Your deals pipeline"}
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus className="h-4 w-4" />
          New Deal
        </button>
      </div>

      <PipelineBoard deals={filteredDeals} onDealUpdate={handleDealUpdate} />
    </div>
  );
}
