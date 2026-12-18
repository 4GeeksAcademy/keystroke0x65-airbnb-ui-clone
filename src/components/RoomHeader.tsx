type RoomHeaderProps = {
  title: string;
  rating: number;
  reviewCount: number;
  location: string;
};

const RoomHeader = ({ title, rating, reviewCount, location }: RoomHeaderProps) => (
  <div className="flex flex-col gap-1 text-center md:text-left">
    <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">{title}</h1>
    <p className="text-neutral-500">{location}</p>
    <p className="mt-1 flex items-center justify-center gap-2 text-sm text-neutral-900 md:justify-start">
      <span>
        <span aria-hidden="true">★ </span>
        <span className="sr-only">Rated </span>
        <span className="font-semibold">{rating.toFixed(2)}</span>
      </span>
      <span aria-hidden="true" className="text-neutral-300">|</span>
      <span>
        {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
      </span>
    </p>
  </div>
);

export default RoomHeader;
