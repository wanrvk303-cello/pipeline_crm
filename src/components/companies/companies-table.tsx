"use client";

import { useRouter } from "next/navigation";
import { DataTable, type Column } from "@/components/shared/data-table";
import type { Company } from "@/types";

interface CompaniesTableProps {
  companies: Company[];
}

export function CompaniesTable({ companies }: CompaniesTableProps) {
  const router = useRouter();

  const columns: Column<Company>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (company) => <span className="font-medium">{company.name}</span>,
    },
    {
      key: "industry",
      header: "Industry",
      sortable: true,
      render: (company) => company.industry || "—",
    },
    {
      key: "website",
      header: "Website",
      render: (company) =>
        company.website ? (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {company.website.replace(/^https?:\/\//, "")}
          </a>
        ) : (
          "—"
        ),
    },
    {
      key: "phone",
      header: "Phone",
      render: (company) => company.phone || "—",
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={companies as (Company & Record<string, unknown>)[]}
      onRowClick={(company) => router.push(`/companies/${company.id}`)}
      searchPlaceholder="Search companies..."
      searchKey="name"
    />
  );
}
