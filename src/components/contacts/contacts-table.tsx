"use client";

import { useRouter } from "next/navigation";
import { DataTable, type Column } from "@/components/shared/data-table";
import type { Contact } from "@/types";

interface ContactsTableProps {
  contacts: Contact[];
}

export function ContactsTable({ contacts }: ContactsTableProps) {
  const router = useRouter();

  const columns: Column<Contact>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (contact) => (
        <span className="font-medium">
          {contact.first_name} {contact.last_name}
        </span>
      ),
    },
    {
      key: "email",
      header: "Email",
      sortable: true,
      render: (contact) => contact.email || "—",
    },
    {
      key: "phone",
      header: "Phone",
      render: (contact) => contact.phone || "—",
    },
    {
      key: "company",
      header: "Company",
      render: (contact) => contact.company?.name || "—",
    },
    {
      key: "title",
      header: "Title",
      render: (contact) => contact.title || "—",
    },
    {
      key: "deals",
      header: "# Deals",
      render: (contact) => (contact.deals?.length || 0).toString(),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={contacts as (Contact & Record<string, unknown>)[]}
      onRowClick={(contact) => router.push(`/contacts/${contact.id}`)}
      searchPlaceholder="Search contacts..."
      searchKey="email"
    />
  );
}
