"use client";

import { useRouter } from "next/navigation";
import { DataTable, type Column } from "@/components/shared/data-table";
import { StageBadge } from "@/components/shared/stage-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Deal } from "@/types";

interface DealsTableProps {
  deals: Deal[];
}

export function DealsTable({ deals }: DealsTableProps) {
  const router = useRouter();

  const columns: Column<Deal>[] = [
    {
      key: "name",
      header: "Deal Name",
      sortable: true,
      render: (deal) => <span className="font-medium">{deal.name}</span>,
    },
    {
      key: "value",
      header: "Value",
      sortable: true,
      render: (deal) => formatCurrency(deal.value),
    },
    {
      key: "stage",
      header: "Stage",
      render: (deal) => <StageBadge stage={deal.stage} />,
    },
    {
      key: "contact",
      header: "Contact",
      render: (deal) =>
        deal.contact
          ? `${deal.contact.first_name} ${deal.contact.last_name}`
          : "—",
    },
    {
      key: "company",
      header: "Company",
      render: (deal) => deal.contact?.company?.name || "—",
    },
    {
      key: "expected_close_date",
      header: "Expected Close",
      sortable: true,
      render: (deal) =>
        deal.expected_close_date ? formatDate(deal.expected_close_date) : "—",
    },
    {
      key: "created_at",
      header: "Created",
      sortable: true,
      render: (deal) => formatDate(deal.created_at),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={deals as (Deal & Record<string, unknown>)[]}
      onRowClick={(deal) => router.push(`/deals/${deal.id}`)}
      searchPlaceholder="Search deals..."
      searchKey="name"
    />
  );
}
