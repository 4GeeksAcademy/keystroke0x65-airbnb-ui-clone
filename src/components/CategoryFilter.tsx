"use client";

import CategoryChip from "@/components/CategoryChip";
import type { Category } from "@/types/listing";

type CategoryFilterProps = {
  categories: Category[];
  activeId: string | null;
  onChange: (id: string | null) => void;
};

const ALL: Category = { id: "all", label: "All", icon: "🏠" };

const CategoryFilter = ({ categories, activeId, onChange }: CategoryFilterProps) => (
  <div
    role="group"
    aria-label="Filter by category"
    className="mx-auto flex max-w-7xl snap-x scroll-px-4 gap-3 overflow-x-auto px-4 py-3 [scrollbar-width:none] md:scroll-px-8 md:px-8 [&::-webkit-scrollbar]:hidden"
  >
    <CategoryChip
      category={ALL}
      isActive={activeId === null}
      onClick={() => onChange(null)}
    />
    {categories.map((category) => {
      const isActive = category.id === activeId;
      return (
        <CategoryChip
          key={category.id}
          category={category}
          isActive={isActive}
          // Clicking the active chip clears the filter.
          onClick={() => onChange(isActive ? null : category.id)}
        />
      );
    })}
  </div>
);

export default CategoryFilter;
