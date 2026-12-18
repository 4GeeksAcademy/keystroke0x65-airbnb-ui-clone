import ListingCard from "@/components/ListingCard";
import ListingCardSkeleton from "@/components/ListingCardSkeleton";
import type { Listing } from "@/types/listing";

type ListingGridProps = {
  listings: Listing[];
  isLoading?: boolean;
  skeletonCount?: number;
  /** Columns from md: up. */
  columns?: 2 | 3;
};

// Full class names so Tailwind can find them.
const COLUMN_CLASSES = { 2: "md:grid-cols-2", 3: "md:grid-cols-3" } as const;

const ListingGrid = ({
  listings,
  isLoading = false,
  skeletonCount = 6,
  columns = 3,
}: ListingGridProps) => {
  if (!isLoading && listings.length === 0) {
    return (
      <p className="py-16 text-center text-neutral-500">
        No stays match your search.
      </p>
    );
  }

  return (
    <div
      aria-busy={isLoading}
      className={`grid grid-cols-1 gap-x-6 gap-y-8 ${COLUMN_CLASSES[columns]}`}
    >
      {isLoading
        ? Array.from({ length: skeletonCount }, (_, i) => (
            <ListingCardSkeleton key={i} />
          ))
        : listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
    </div>
  );
};

export default ListingGrid;
