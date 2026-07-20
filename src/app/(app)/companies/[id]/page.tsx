"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { CompanyForm } from "@/components/companies/company-form";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, Globe, Phone, MapPin, Users, Briefcase, Pencil, X } from "lucide-react";
import type { Company, Contact, Deal } from "@/types";

export default function CompanyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [company, setCompany] = useState<Company | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditForm, setShowEditForm] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const [companyRes, contactsRes] = await Promise.all([
        fetch(`/api/companies/${params.id}`),
        fetch(`/api/contacts?companyId=${params.id}`),
      ]);

      if (companyRes.ok) {
        const companyData = await companyRes.json();
        setCompany(companyData);
      }
      if (contactsRes.ok) {
        const contactsData = await contactsRes.json();
        setContacts(contactsData);
        // Collect all deals from contacts
        const allDeals = contactsData.flatMap((c: Contact) => c.deals || []);
        setDeals(allDeals as Deal[]);
      }
      setLoading(false);
    }
    fetchData();
  }, [params.id]);

  const handleUpdate = async (data: Partial<Company>) => {
    try {
      const res = await fetch(`/api/companies/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        return { error: err.error };
      }

      const updatedCompany = await res.json();
      setCompany(updatedCompany);
      setShowEditForm(false);
      return {};
    } catch {
      return { error: "Failed to update company" };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Company not found</p>
        <button
          onClick={() => router.push("/companies")}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to companies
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
            <h1 className="text-2xl font-bold text-gray-900">{company.name}</h1>
            {company.industry && (
              <p className="text-gray-600">{company.industry}</p>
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
              <h2 className="text-lg font-semibold">Edit Company</h2>
              <button onClick={() => setShowEditForm(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="h-5 w-5" />
              </button>
            </div>
            <CompanyForm
              company={company}
              onSubmit={handleUpdate}
              onCancel={() => setShowEditForm(false)}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Company Info</h2>
            <dl className="space-y-3">
              {company.website && (
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-gray-400" />
                  <dd>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {company.website.replace(/^https?:\/\//, "")}
                    </a>
                  </dd>
                </div>
              )}
              {company.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <dd className="text-sm">{company.phone}</dd>
                </div>
              )}
              {company.address && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <dd className="text-sm">{company.address}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="h-5 w-5" /> Contacts ({contacts.length})
            </h2>
            {contacts.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 -mx-2 px-2 rounded"
                    onClick={() => router.push(`/contacts/${contact.id}`)}
                  >
                    <div>
                      <p className="font-medium text-gray-900">
                        {contact.first_name} {contact.last_name}
                      </p>
                      <p className="text-sm text-gray-500">{contact.title || contact.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No contacts at this company.</p>
            )}
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Briefcase className="h-5 w-5" /> Deals ({deals.length})
            </h2>
            {deals.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {deals.map((deal) => (
                  <div
                    key={deal.id}
                    className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 -mx-2 px-2 rounded"
                    onClick={() => router.push(`/deals/${deal.id}`)}
                  >
                    <div>
                      <p className="font-medium text-gray-900">{deal.name}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-green-600">
                        {formatCurrency(deal.value)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No deals at this company.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
