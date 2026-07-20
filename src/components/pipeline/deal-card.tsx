"use client";

import { Draggable } from "@hello-pangea/dnd";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Deal } from "@/types";

interface DealCardProps {
  deal: Deal;
  index: number;
}

export function DealCard({ deal, index }: DealCardProps) {
  return (
    <Draggable draggableId={deal.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`rounded-lg border bg-white p-3 shadow-sm ${
            snapshot.isDragging ? "shadow-lg" : ""
          }`}
        >
          <div className="flex items-start justify-between">
            <h4 className="text-sm font-medium text-gray-900">{deal.name}</h4>
            <span className="text-sm font-semibold text-green-600">
              {formatCurrency(deal.value)}
            </span>
          </div>

          {deal.contact && (
            <p className="mt-1 text-xs text-gray-500">
              {deal.contact.first_name} {deal.contact.last_name}
            </p>
          )}

          {deal.expected_close_date && (
            <p className="mt-2 text-xs text-gray-400">
              Close: {formatDate(deal.expected_close_date)}
            </p>
          )}

          <div className="mt-2 flex items-center justify-between">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-800">
              {deal.owner?.full_name
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase() || "U"}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
