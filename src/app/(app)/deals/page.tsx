"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { useAuth } from "@/app/providers";
import { DealsTable } from "@/components/deals/deals-table";
import { EmptyState } from "@/components/shared/empty-state";
import { Briefcase, Plus } from "lucide-react";
import type { Deal } from "@/types";

export default function DealsPage() {
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDeals() {
      const supabase = createBrowserClient();
      const { data } = await supabase
        .from("deals")
        .select("*, contact:contacts(*, company:companies(*))")
        .order("created_at", { ascending: false });

      if (data) setDeals(data as Deal[]);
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Deals</h1>
          <p className="text-gray-600">
            {isManager ? "All deals in the pipeline" : "Your deals"}
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus className="h-4 w-4" />
          New Deal
        </button>
      </div>

      {filteredDeals.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-12 w-12" />}
          title="No deals yet"
          description="Create your first deal to get started."
          action={
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus className="mr-2 inline h-4 w-4" />
              New Deal
            </button>
          }
        />
      ) : (
        <DealsTable deals={filteredDeals} />
      )}
    </div>
  );
}
