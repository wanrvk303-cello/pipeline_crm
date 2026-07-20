"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { ContactsTable } from "@/components/contacts/contacts-table";
import { ContactForm } from "@/components/contacts/contact-form";
import { EmptyState } from "@/components/shared/empty-state";
import { Users, Plus, X } from "lucide-react";
import type { Contact, Company } from "@/types";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const supabase = createBrowserClient();
      const [contactsRes, companiesRes] = await Promise.all([
        supabase.from("contacts").select("*, company:companies(*), deals(*)").order("last_name"),
        supabase.from("companies").select("*").order("name"),
      ]);

      if (contactsRes.data) setContacts(contactsRes.data as Contact[]);
      if (companiesRes.data) setCompanies(companiesRes.data as Company[]);
      setLoading(false);
    }
    fetchData();
  }, []);

  const handleCreate = async (data: Partial<Contact>) => {
    const supabase = createBrowserClient();
    const { data: newContact, error } = await supabase
      .from("contacts")
      .insert(data)
      .select()
      .single();

    if (error) return { error: error.message };
    if (newContact) {
      setContacts((prev) => [...prev, newContact as Contact]);
      setShowForm(false);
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contacts</h1>
          <p className="text-gray-600">Manage your contacts</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          New Contact
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">New Contact</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ContactForm
              companies={companies}
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {contacts.length === 0 ? (
        <EmptyState
          icon={<Users className="h-12 w-12" />}
          title="No contacts yet"
          description="Add your first contact to get started."
          action={
            <button
              onClick={() => setShowForm(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Plus className="mr-2 inline h-4 w-4" />
              New Contact
            </button>
          }
        />
      ) : (
        <ContactsTable contacts={contacts} />
      )}
    </div>
  );
}
