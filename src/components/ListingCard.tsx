import Link from "next/link";
import type { Listing } from "@/types/listing";

type ListingCardProps = {
  listing: Listing;
};

const ListingCard = ({ listing }: ListingCardProps) => (
  <Link
    href={`/rooms/${listing.id}`}
    className="group flex flex-col gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
  >
    <div
      role="img"
      aria-label={`Photo of ${listing.title}`}
      className={`aspect-[4/3] w-full rounded-2xl md:aspect-square ${listing.thumbnail} transition-opacity group-hover:opacity-90`}
    />
    <div className="flex items-start justify-between gap-2">
      <h3 className="truncate font-semibold text-neutral-900">{listing.title}</h3>
      <span className="shrink-0 text-sm text-neutral-900">
        <span aria-hidden="true">★ </span>
        <span className="sr-only">Rated </span>
        {listing.rating.toFixed(2)}
        <span aria-hidden="true"> ({listing.reviewCount})</span>
        <span className="sr-only">, {listing.reviewCount} reviews</span>
      </span>
    </div>
    <p className="-mt-1 text-sm text-neutral-500">{listing.location}</p>
    <p className="text-sm text-neutral-900">
      <span className="font-semibold">${listing.pricePerNight}</span> night
    </p>
  </Link>
);

export default ListingCard;
