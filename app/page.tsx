"use client";

import { useState, useMemo } from "react";
import Grid from "@/components/Grid";
import FilterPanel from "@/components/FilterPanel";
import SubmitButton from "@/components/SubmitButton";
import { Customer, FilterState } from "@/lib/types";
import { calculateRFMScores } from "@/lib/rfmScoring";
import data from "@/public/data.json";

export default function Home() {
  const isFilterActive = (filter: { min: number; max: number }) => filter.min > 0 || filter.max > 0;

  // Ham datayı yükle ve skorları hesapla
  const customers = useMemo(() => {
    return calculateRFMScores(data as Customer[]);
  }, []);

  const [filters, setFilters] = useState<FilterState>({
    recency: { min: 0, max: 0 },
    frequency: { min: 0, max: 0 },
    monetary: { min: 0, max: 0 }
  });

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  // Grid performansı için customer'ları koordinatlara göre grupla
  const customersByCoordinate = useMemo(() => {
    const map = new Map<string, typeof customers>();

    customers.forEach((customer) => {
      const key = `${customer.frequency_score}-${customer.monetary_score}`;
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key)!.push(customer);
    });

    return map;
  }, [customers]);

  const matchingIds = useMemo(() => {
    const hasActiveFilter =
      isFilterActive(filters.recency) || isFilterActive(filters.frequency) || isFilterActive(filters.monetary);

    if (!hasActiveFilter) {
      return new Set(customers.map((c) => c.id));
    }

    return new Set(
      customers
        .filter((customer) => {
          const recencyMatch =
            (!filters.recency.min || customer.recency >= filters.recency.min) &&
            (!filters.recency.max || customer.recency <= filters.recency.max);

          const frequencyMatch =
            (!filters.frequency.min || customer.frequency >= filters.frequency.min) &&
            (!filters.frequency.max || customer.frequency <= filters.frequency.max);

          const monetaryMatch =
            (!filters.monetary.min || customer.monetary >= filters.monetary.min) &&
            (!filters.monetary.max || customer.monetary <= filters.monetary.max);

          return recencyMatch && frequencyMatch && monetaryMatch;
        })
        .map((c) => c.id)
    );
  }, [customers, filters]);

  const handleToggleSelection = (id: number) => {
    // Sadece filtreye uyan müşteriler seçilebilir
    if (!matchingIds.has(id)) {
      return;
    }

    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleClearFilters = () => {
    setFilters({
      recency: { min: 0, max: 0 },
      frequency: { min: 0, max: 0 },
      monetary: { min: 0, max: 0 }
    });
  };

  return (
    <main className="min-h-screen w-full bg-gray-50 flex flex-col gap-4 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">RFM Segmentasyon Paneli</h1>
        <p className="text-sm text-gray-600">
          Recency, Frequency ve Monetary değerlerine göre müşteri segmentleri analizi
        </p>
        <p className="text-xs text-gray-500">
          Toplam Müşteri: {customers.length} | Filtreye Uygun: {matchingIds.size} | Seçili: {selectedIds.size}
        </p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[350px_1fr] gap-4 max-w-full">
        {/* Sol panel - Filtreler ve Buton */}
        <div className="space-y-4">
          <FilterPanel filters={filters} onFilterChange={setFilters} onClearFilters={handleClearFilters} />
          <SubmitButton selectedIds={selectedIds} matchingIds={matchingIds} />
        </div>

        {/* Sağ panel - Grid */}
        <div className="min-w-0 overflow-x-auto">
          <Grid
            customersByCoordinate={customersByCoordinate}
            selectedIds={selectedIds}
            matchingIds={matchingIds}
            onToggleSelection={handleToggleSelection}
          />
        </div>
      </div>
    </main>
  );
}
