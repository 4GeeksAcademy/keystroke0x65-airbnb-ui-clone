const ListingCardSkeleton = () => (
  <div aria-hidden="true" className="flex animate-pulse flex-col gap-2">
    <div className="aspect-square w-full rounded-xl bg-neutral-200" />
    <div className="h-4 w-3/4 rounded bg-neutral-200" />
    <div className="h-3 w-1/2 rounded bg-neutral-200" />
    <div className="h-3 w-1/3 rounded bg-neutral-200" />
  </div>
);

export default ListingCardSkeleton;
