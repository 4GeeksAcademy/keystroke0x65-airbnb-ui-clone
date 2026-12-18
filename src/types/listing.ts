/**
 * Shared data shapes. Images are placeholders: each is a Tailwind
 * background class (for example "bg-sky-300"), not an image URL.
 */

export interface Category {
  id: string;
  label: string;
  /** An emoji. */
  icon: string;
}

export interface Host {
  name: string;
  /** Tailwind background class for the avatar placeholder. */
  avatar: string;
  yearsHosting: number;
  isSuperhost: boolean;
}

export interface Amenity {
  id: string;
  label: string;
  /** An emoji. */
  icon: string;
}

/** Summary fields shown on a listing card. */
export interface Listing {
  id: string;
  title: string;
  /** "City, Country" */
  location: string;
  categoryId: string;
  pricePerNight: number;
  /** 0 to 5 */
  rating: number;
  reviewCount: number;
  /** Tailwind background class for the card image placeholder. */
  thumbnail: string;
}

/** Full detail for one listing, used on the room page. */
export interface Room extends Listing {
  /** Tailwind background classes, one per photo placeholder. */
  images: string[];
  description: string;
  host: Host;
  amenities: Amenity[];
  maxGuests: number;
}

export type SortOrder = "price-asc" | "price-desc";
