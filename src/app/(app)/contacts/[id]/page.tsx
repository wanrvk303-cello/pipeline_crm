"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { ContactForm } from "@/components/contacts/contact-form";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft, Mail, Phone, Building2, Briefcase, Pencil, X } from "lucide-react";
import type { Contact, Company, Deal } from "@/types";

export default function ContactDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [contact, setContact] = useState<Contact | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditForm, setShowEditForm] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const supabase = createBrowserClient();
      const [contactRes, companiesRes] = await Promise.all([
        supabase
          .from("contacts")
          .select("*, company:companies(*), deals(*)")
          .eq("id", params.id as string)
          .single(),
        supabase.from("companies").select("*").order("name"),
      ]);

      if (contactRes.data) setContact(contactRes.data as Contact);
      if (companiesRes.data) setCompanies(companiesRes.data as Company[]);
      setLoading(false);
    }
    fetchData();
  }, [params.id]);

  const handleUpdate = async (data: Partial<Contact>) => {
    const supabase = createBrowserClient();
    const { data: updatedContact, error } = await supabase
      .from("contacts")
      .update(data)
      .eq("id", params.id as string)
      .select("*, company:companies(*), deals(*)")
      .single();

    if (error) return { error: error.message };
    if (updatedContact) {
      setContact(updatedContact as Contact);
      setShowEditForm(false);
    }
    return {};
  };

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
      <div className="flex items-center justify-between">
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
        <button
          onClick={() => setShowEditForm(true)}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50"
        >
          <Pencil className="h-4 w-4" />
          Edit
        </button>
      </div>

      {showEditForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Edit Contact</h2>
              <button onClick={() => setShowEditForm(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ContactForm
              contact={contact}
              companies={companies}
              onSubmit={handleUpdate}
              onCancel={() => setShowEditForm(false)}
            />
          </div>
        </div>
      )}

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
                {contact.deals.map((deal: Deal) => (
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
                      <span className="text-sm font-medium text-green-600">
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
