"use client";

import { CustomerWithScores } from "@/lib/types";
import GridCell from "./GridCell";

interface GridProps {
  customersByCoordinate: Map<string, CustomerWithScores[]>;
  selectedIds: Set<number>;
  matchingIds: Set<number>;
  onToggleSelection: (id: number) => void;
}

export default function Grid({ customersByCoordinate, selectedIds, matchingIds, onToggleSelection }: GridProps) {
  return (
    <div className="w-full bg-white p-4 rounded-lg shadow-md h-full">
      <div className="mb-3">
        <h2 className="text-lg font-bold mb-1">5x5 RFM Grid</h2>
        <p className="text-xs text-gray-600">X-ekseni: Frequency Score (1-5) | Y-ekseni: Monetary Score (1-5)</p>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="flex">
            <div className="w-8 flex items-center justify-center">
              <div className="text-xs font-semibold text-gray-700 -rotate-90 whitespace-nowrap">Monetary →</div>
            </div>

            <div className="flex-1 grid grid-cols-5 gap-1">
              {[5, 4, 3, 2, 1].map((y) =>
                [1, 2, 3, 4, 5].map((x) => {
                  const cellCustomers = customersByCoordinate.get(`${x}-${y}`) || [];
                  return (
                    <GridCell
                      key={`${x}-${y}`}
                      x={x}
                      y={y}
                      customers={cellCustomers}
                      selectedIds={selectedIds}
                      matchingIds={matchingIds}
                      onToggleSelection={onToggleSelection}
                    />
                  );
                })
              )}
            </div>
          </div>

          <div className="text-center mt-2 ml-8">
            <div className="text-xs font-semibold text-gray-700">Frequency →</div>
          </div>
        </div>
      </div>
    </div>
  );
}
