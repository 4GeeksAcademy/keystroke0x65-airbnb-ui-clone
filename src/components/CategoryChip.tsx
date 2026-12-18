"use client";

import type { Category } from "@/types/listing";

type CategoryChipProps = {
  category: Category;
  isActive: boolean;
  onClick: () => void;
};

const CategoryChip = ({ category, isActive, onClick }: CategoryChipProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={isActive}
    className={`flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
      isActive
        ? "border-neutral-900 bg-neutral-100 font-semibold text-neutral-900"
        : "border-neutral-200 text-neutral-600 hover:border-neutral-400 hover:text-neutral-900"
    }`}
  >
    <span aria-hidden="true">{category.icon}</span>
    {category.label}
  </button>
);

export default CategoryChip;
