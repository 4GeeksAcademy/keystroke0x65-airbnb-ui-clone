import SortSelect from "@/components/SortSelect";
import type { SortOrder } from "@/types/listing";

type ResultsHeaderProps = {
  count: number;
  isLoading: boolean;
  sortOrder: SortOrder;
  onSortChange: (value: SortOrder) => void;
};

const ResultsHeader = ({
  count,
  isLoading,
  sortOrder,
  onSortChange,
}: ResultsHeaderProps) => (
  <div className="flex items-center justify-between gap-3 pb-4">
    <h1 aria-live="polite" className="text-lg font-semibold text-neutral-900">
      {isLoading ? "Loading stays…" : `${count} ${count === 1 ? "stay" : "stays"}`}
    </h1>
    <SortSelect value={sortOrder} onChange={onSortChange} />
  </div>
);

export default ResultsHeader;
