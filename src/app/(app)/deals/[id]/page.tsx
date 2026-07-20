"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { useAuth } from "@/app/providers";
import { StageBadge } from "@/components/shared/stage-badge";
import { DealForm } from "@/components/deals/deal-form";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft, Building2, User, Calendar, DollarSign, Pencil, Trash2, X } from "lucide-react";
import type { Deal, Contact } from "@/types";

export default function DealDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [deal, setDeal] = useState<Deal | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const supabase = createBrowserClient();
      const [dealRes, contactsRes] = await Promise.all([
        supabase
          .from("deals")
          .select("*, contact:contacts(*, company:companies(*))")
          .eq("id", params.id as string)
          .single(),
        supabase
          .from("contacts")
          .select("*, company:companies(*)")
          .order("last_name"),
      ]);

      if (dealRes.data) setDeal(dealRes.data as Deal);
      if (contactsRes.data) setContacts(contactsRes.data as Contact[]);
      setLoading(false);
    }
    fetchData();
  }, [params.id]);

  const handleUpdate = async (data: Partial<Deal>) => {
    const supabase = createBrowserClient();
    const { data: updatedDeal, error } = await supabase
      .from("deals")
      .update(data)
      .eq("id", params.id as string)
      .select("*, contact:contacts(*, company:companies(*))")
      .single();

    if (error) return { error: error.message };
    if (updatedDeal) {
      setDeal(updatedDeal as Deal);
      setShowEditForm(false);
    }
    return {};
  };

  const handleDelete = async () => {
    const supabase = createBrowserClient();
    const { error } = await supabase.from("deals").delete().eq("id", params.id as string);

    if (error) {
      alert("Failed to delete deal");
      return;
    }
    router.push("/deals");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Deal not found</p>
        <button
          onClick={() => router.push("/deals")}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to deals
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{deal.name}</h1>
            <div className="flex items-center gap-3 mt-1">
              <StageBadge stage={deal.stage} />
              <span className="text-lg font-semibold text-green-600">
                {formatCurrency(deal.value)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowEditForm(true)}
            className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold mb-4">Delete Deal</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete &quot;{deal.name}&quot;? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Edit Deal</h2>
              <button onClick={() => setShowEditForm(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="h-5 w-5" />
              </button>
            </div>
            <DealForm
              deal={deal}
              contacts={contacts}
              onSubmit={handleUpdate}
              onCancel={() => setShowEditForm(false)}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Deal Details</h2>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-gray-500 flex items-center gap-2">
                  <DollarSign className="h-4 w-4" /> Value
                </dt>
                <dd className="mt-1 text-lg font-semibold">{formatCurrency(deal.value)}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500">Stage</dt>
                <dd className="mt-1">
                  <StageBadge stage={deal.stage} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500 flex items-center gap-2">
                  <Calendar className="h-4 w-4" /> Expected Close
                </dt>
                <dd className="mt-1">
                  {deal.expected_close_date ? formatDate(deal.expected_close_date) : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500">Created</dt>
                <dd className="mt-1">{formatDate(deal.created_at)}</dd>
              </div>
            </dl>

            {deal.notes && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-500">Notes</h3>
                <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{deal.notes}</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {deal.contact && (
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="h-5 w-5" /> Contact
              </h3>
              <p className="font-medium">
                {deal.contact.first_name} {deal.contact.last_name}
              </p>
              {deal.contact.email && (
                <p className="text-sm text-gray-500 mt-1">{deal.contact.email}</p>
              )}
              {deal.contact.title && (
                <p className="text-sm text-gray-500">{deal.contact.title}</p>
              )}
              {deal.contact.company && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <Building2 className="h-4 w-4" /> {deal.contact.company.name}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
