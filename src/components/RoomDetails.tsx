import AmenitiesGrid from "@/components/AmenitiesGrid";
import BackButton from "@/components/BackButton";
import BookingCard from "@/components/BookingCard";
import HostInfo from "@/components/HostInfo";
import PhotoGallery from "@/components/PhotoGallery";
import RoomHeader from "@/components/RoomHeader";
import type { Room } from "@/types/listing";

type RoomDetailsProps = {
  room: Room;
};

const RoomDetails = ({ room }: RoomDetailsProps) => (
  <div className="flex flex-col gap-6">
    <div>
      <BackButton />
    </div>
    <PhotoGallery key={room.id} images={room.images} title={room.title} />
    <div className="flex flex-col gap-8 md:grid md:grid-cols-3 md:items-start md:gap-12">
      <div className="flex flex-col gap-6 md:col-span-2">
        <RoomHeader
          title={room.title}
          rating={room.rating}
          reviewCount={room.reviewCount}
          location={room.location}
        />
        <HostInfo host={room.host} />
        <section aria-labelledby="about-heading" className="flex flex-col gap-3">
          <h2 id="about-heading" className="text-xl font-semibold text-neutral-900">
            About this place
          </h2>
          <p className="leading-relaxed text-neutral-700">{room.description}</p>
        </section>
        <AmenitiesGrid amenities={room.amenities} />
      </div>
      <aside className="md:sticky md:top-24">
        <BookingCard pricePerNight={room.pricePerNight} maxGuests={room.maxGuests} />
      </aside>
    </div>
  </div>
);

export default RoomDetails;
