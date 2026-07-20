"use client";

import { DataTable, type Column } from "@/components/shared/data-table";
import { StageBadge } from "@/components/shared/stage-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Deal } from "@/types";

interface RecentDealsProps {
  deals: Deal[];
}

export function RecentDeals({ deals }: RecentDealsProps) {
  const columns: Column<Deal>[] = [
    {
      key: "name",
      header: "Deal Name",
      sortable: true,
      render: (deal) => (
        <span className="font-medium">{deal.name}</span>
      ),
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
      key: "expected_close_date",
      header: "Expected Close",
      sortable: true,
      render: (deal) =>
        deal.expected_close_date ? formatDate(deal.expected_close_date) : "—",
    },
  ];

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Deals</h2>
      <DataTable columns={columns} data={deals as (Deal & Record<string, unknown>)[]} />
    </div>
  );
}
