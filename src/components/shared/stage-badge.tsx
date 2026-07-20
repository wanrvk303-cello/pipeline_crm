"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";
import type { DealStage } from "@/types";

const stageConfig: Record<DealStage, { label: string; className: string }> = {
  lead: {
    label: "Lead",
    className: "bg-gray-100 text-gray-800",
  },
  contacted: {
    label: "Contacted",
    className: "bg-blue-100 text-blue-800",
  },
  proposal: {
    label: "Proposal",
    className: "bg-yellow-100 text-yellow-800",
  },
  won: {
    label: "Won",
    className: "bg-green-100 text-green-800",
  },
  lost: {
    label: "Lost",
    className: "bg-red-100 text-red-800",
  },
};

export const StageBadge = memo(function StageBadge({ stage }: { stage: DealStage }) {
  const config = stageConfig[stage];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.className
      )}
    >
      {config.label}
    </span>
  );
});
