"use client";

import { useState } from "react";
import {
  DragDropContext,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";
import { DealCard } from "./deal-card";
import type { Deal, DealStage } from "@/types";
import { cn } from "@/lib/utils";

interface PipelineBoardProps {
  deals: Deal[];
  onDealUpdate: (deal: Deal) => void;
}

const stages: { key: DealStage; label: string; color: string }[] = [
  { key: "lead", label: "Lead", color: "bg-gray-500" },
  { key: "contacted", label: "Contacted", color: "bg-blue-500" },
  { key: "proposal", label: "Proposal", color: "bg-yellow-500" },
  { key: "won", label: "Won", color: "bg-green-500" },
  { key: "lost", label: "Lost", color: "bg-red-500" },
];

export function PipelineBoard({ deals, onDealUpdate }: PipelineBoardProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = () => setIsDragging(true);
  const handleDragEnd = async (result: DropResult) => {
    setIsDragging(false);

    if (!result.destination) return;

    const { draggableId, destination } = result;
    const newStage = destination.droppableId as DealStage;

    // Find the deal
    const deal = deals.find((d) => d.id === draggableId);
    if (!deal || deal.stage === newStage) return;

    // Optimistic update
    onDealUpdate({ ...deal, stage: newStage });

    // Update in database via API
    try {
      await fetch(`/api/deals/${draggableId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: newStage }),
      });
    } catch {
      // Revert on error
      onDealUpdate(deal);
    }
  };

  const groupedDeals = stages.map((stage) => ({
    ...stage,
    deals: deals.filter((d) => d.stage === stage.key),
  }));

  return (
    <DragDropContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {groupedDeals.map((stage) => (
          <div key={stage.key} className="min-w-[280px] flex-1">
            <div className="mb-3 flex items-center gap-2">
              <div className={cn("h-2 w-2 rounded-full", stage.color)} />
              <h3 className="text-sm font-medium text-gray-700">
                {stage.label}
              </h3>
              <span className="text-xs text-gray-500">
                ({stage.deals.length})
              </span>
            </div>

            <Droppable droppableId={stage.key}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={cn(
                    "min-h-[200px] rounded-lg p-2 transition-colors",
                    snapshot.isDraggingOver
                      ? "bg-blue-50"
                      : "bg-gray-100"
                  )}
                >
                  {stage.deals.map((deal, index) => (
                    <DealCard key={deal.id} deal={deal} index={index} />
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
}
