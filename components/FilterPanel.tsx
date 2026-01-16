"use client";

import { FilterState } from "@/lib/types";
import FilterInput from "./FilterInput";

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export default function FilterPanel({ filters, onFilterChange, onClearFilters }: FilterPanelProps) {

  const handleChange = (metric: "recency" | "frequency" | "monetary", type: "min" | "max", value: string) => {
    const numValue = value === "" ? 0 : parseInt(value);
    onFilterChange({
      ...filters,
      [metric]: {
        ...filters[metric],
        [type]: numValue
      }
    });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col gap-3">
      <h2 className="text-lg font-bold">Filtreler</h2>

      <div className="flex flex-col gap-3">
        <FilterInput label="Recency (gün)" metric="recency" values={filters.recency} onChange={handleChange} />

        <FilterInput
          label="Frequency (alışveriş)"
          metric="frequency"
          values={filters.frequency}
          onChange={handleChange}
        />

        <FilterInput label="Monetary (tutar)" metric="monetary" values={filters.monetary} onChange={handleChange} />
      </div>

      <button
        onClick={onClearFilters}
        className="mt-3 w-full px-3 py-2 text-sm bg-gray-500 hover:bg-gray-600 text-white rounded-md transition-colors"
      >
        Filtreleri Temizle
      </button>
    </div>
  );
}
