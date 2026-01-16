"use client";

import { memo } from "react";
import { CustomerWithScores } from "@/lib/types";

interface GridCellProps {
  x: number;
  y: number;
  customers: CustomerWithScores[];
  selectedIds: Set<number>;
  matchingIds: Set<number>;
  onToggleSelection: (id: number) => void;
}

function GridCell({ x, y, customers, selectedIds, matchingIds, onToggleSelection }: GridCellProps) {
  return (
    <div className="border border-gray-300 p-2 min-h-[100px] bg-white">
      <div className="text-xs font-semibold text-gray-600 mb-2 text-center">
        F:{x} / M:{y}
      </div>
      <div className="space-y-1">
        {customers.map((customer) => {
          const isSelected = selectedIds.has(customer.id);
          const isMatching = matchingIds.has(customer.id);

          return (
            <button
              key={customer.id}
              onClick={() => onToggleSelection(customer.id)}
              disabled={!isMatching}
              className={`
                w-full px-2 py-1.5 text-xs rounded transition-all text-left
                ${isSelected ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"}
                ${isMatching ? "ring-1 ring-green-500 hover:opacity-90" : "opacity-40 cursor-not-allowed"}
              `}
            >
              <div className="font-semibold">ID: {customer.id}</div>
              <div className="text-[10px] opacity-75 mt-0.5">
                R:{customer.recency} F:{customer.frequency} M:{customer.monetary}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default memo(GridCell);