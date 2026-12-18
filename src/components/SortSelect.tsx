"use client";

import type { SortOrder } from "@/types/listing";

type SortSelectProps = {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
};

const OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const SortSelect = ({ value, onChange }: SortSelectProps) => (
  <label className="flex items-center gap-2 text-sm">
    <span className="sr-only md:not-sr-only md:text-neutral-500">Sort by</span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as SortOrder)}
      className="rounded-full border border-neutral-300 bg-white px-4 py-2 font-medium text-neutral-900 focus:outline-2 focus:outline-teal-600"
    >
      {OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);

export default SortSelect;
