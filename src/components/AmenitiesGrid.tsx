import AmenityItem from "@/components/AmenityItem";
import type { Amenity } from "@/types/listing";

type AmenitiesGridProps = {
  amenities: Amenity[];
  limit?: number;
};

const AmenitiesGrid = ({ amenities, limit = 10 }: AmenitiesGridProps) => (
  <section aria-labelledby="amenities-heading" className="flex flex-col gap-4">
    <h2 id="amenities-heading" className="text-xl font-semibold text-neutral-900">
      What this place offers
    </h2>
    <ul className="grid grid-cols-2 gap-x-4 gap-y-4">
      {amenities.slice(0, limit).map((amenity) => (
        <AmenityItem key={amenity.id} amenity={amenity} />
      ))}
    </ul>
  </section>
);

export default AmenitiesGrid;
