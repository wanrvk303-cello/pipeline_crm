"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { StageBadge } from "@/components/shared/stage-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft, Building2, Mail, Phone, Briefcase } from "lucide-react";
import type { Contact } from "@/types";

export default function ContactDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [contact, setContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContact() {
      const supabase = createBrowserClient();
      const { data } = await supabase
        .from("contacts")
        .select("*, company:companies(*), deals(*)")
        .eq("id", params.id as string)
        .single();

      if (data) setContact(data as Contact);
      setLoading(false);
    }
    fetchContact();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!contact) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Contact not found</p>
        <button
          onClick={() => router.push("/contacts")}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to contacts
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {contact.first_name} {contact.last_name}
          </h1>
          {contact.title && (
            <p className="text-gray-600">{contact.title}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Info</h2>
            <dl className="space-y-3">
              {contact.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <dd className="text-sm">{contact.email}</dd>
                </div>
              )}
              {contact.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <dd className="text-sm">{contact.phone}</dd>
                </div>
              )}
              {contact.company && (
                <div className="flex items-center gap-3">
                  <Building2 className="h-4 w-4 text-gray-400" />
                  <dd className="text-sm">{contact.company.name}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Briefcase className="h-5 w-5" /> Deals ({contact.deals?.length || 0})
            </h2>
            {contact.deals && contact.deals.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {contact.deals.map((deal) => (
                  <div
                    key={deal.id}
                    className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 -mx-2 px-2 rounded"
                    onClick={() => router.push(`/deals/${deal.id}`)}
                  >
                    <div>
                      <p className="font-medium text-gray-900">{deal.name}</p>
                      <p className="text-sm text-gray-500">
                        {formatDate(deal.created_at)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StageBadge stage={deal.stage} />
                      <span className="font-medium text-green-600">
                        {formatCurrency(deal.value)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No deals associated with this contact.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
