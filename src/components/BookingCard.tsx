"use client";

import { useState } from "react";
import GuestCounter from "@/components/GuestCounter";

type BookingCardProps = {
  pricePerNight: number;
  maxGuests: number;
};

const BookingCard = ({ pricePerNight, maxGuests }: BookingCardProps) => {
  const [guests, setGuests] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  const changeGuests = (value: number) => {
    setGuests(Math.min(maxGuests, Math.max(1, value)));
    setConfirmed(false);
  };

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-neutral-200 p-6 shadow-lg">
      <p className="text-neutral-900">
        <span className="text-2xl font-semibold">${pricePerNight}</span> night
      </p>
      <GuestCounter value={guests} max={maxGuests} onChange={changeGuests} />
      <button
        type="button"
        onClick={() => setConfirmed(true)}
        className="w-full rounded-lg bg-teal-600 py-3 font-semibold text-white hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
      >
        Reserve
      </button>
      <p aria-live="polite" className="text-center text-sm text-neutral-500">
        {confirmed
          ? `Reserved for ${guests} ${guests === 1 ? "guest" : "guests"} (demo, nothing was booked).`
          : "You won't be charged yet"}
      </p>
    </div>
  );
};

export default BookingCard;
