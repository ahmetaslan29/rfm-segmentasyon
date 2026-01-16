"use client";

interface FilterInputProps {
  label: string;
  metric: "recency" | "frequency" | "monetary";
  values: { min: number; max: number };
  onChange: (metric: "recency" | "frequency" | "monetary", type: "min" | "max", value: string) => void;
}

export default function FilterInput({ label, metric, values, onChange }: FilterInputProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Min"
          value={values.min || ""}
          onChange={(e) => onChange(metric, "min", e.target.value)}
          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md bg-white text-gray-900"
        />
        <input
          type="number"
          placeholder="Max"
          value={values.max || ""}
          onChange={(e) => onChange(metric, "max", e.target.value)}
          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md bg-white text-gray-900"
        />
      </div>
    </div>
  );
}
