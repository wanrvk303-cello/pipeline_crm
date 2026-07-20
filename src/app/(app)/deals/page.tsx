"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/app/providers";
import { DealsTable } from "@/components/deals/deals-table";
import { DealForm } from "@/components/deals/deal-form";
import { EmptyState } from "@/components/shared/empty-state";
import { Briefcase, Plus, X } from "lucide-react";
import type { Deal, Contact } from "@/types";

export default function DealsPage() {
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const [dealsRes, contactsRes] = await Promise.all([
        fetch("/api/deals"),
        fetch("/api/contacts"),
      ]);

      if (dealsRes.ok) {
        const dealsData = await dealsRes.json();
        setDeals(dealsData);
      }
      if (contactsRes.ok) {
        const contactsData = await contactsRes.json();
        setContacts(contactsData);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const handleCreateDeal = async (data: Partial<Deal>) => {
    try {
      const res = await fetch("/api/deals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        return { error: err.error };
      }

      const newDeal = await res.json();
      setDeals((prev) => [newDeal, ...prev]);
      setShowForm(false);
      return {};
    } catch {
      return { error: "Failed to create deal" };
    }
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
          <h1 className="text-2xl font-bold text-gray-900">Deals</h1>
          <p className="text-gray-600">
            {isManager ? "All deals in the pipeline" : "Your deals"}
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          New Deal
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">New Deal</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="h-5 w-5" />
              </button>
            </div>
            <DealForm
              contacts={contacts}
              onSubmit={handleCreateDeal}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {filteredDeals.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-12 w-12" />}
          title="No deals yet"
          description="Create your first deal to get started."
          action={
            <button
              onClick={() => setShowForm(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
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
