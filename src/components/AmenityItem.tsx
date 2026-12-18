import type { Amenity } from "@/types/listing";

type AmenityItemProps = {
  amenity: Amenity;
};

const AmenityItem = ({ amenity }: AmenityItemProps) => (
  <li className="flex items-center gap-3 text-sm text-neutral-900">
    <span aria-hidden="true" className="text-xl">
      {amenity.icon}
    </span>
    {amenity.label}
  </li>
);

export default AmenityItem;
