"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import RoomDetails from "@/components/RoomDetails";
import RoomNotFound from "@/components/RoomNotFound";
import RoomSkeleton from "@/components/RoomSkeleton";
import { getRoomById } from "@/data/rooms";
import type { Room } from "@/types/listing";

const LOAD_DELAY_MS = 1000;

const RoomPage = () => {
  const { id } = useParams<{ id: string }>();
  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedId, setLoadedId] = useState(id);

  // When the id changes, go back to the loading state straight away.
  // (Setting state during render is React's recommended way to reset
  // state on a prop change; calling it inside the effect would cause an
  // extra render and is flagged by the linter.)
  if (loadedId !== id) {
    setLoadedId(id);
    setRoom(null);
    setIsLoading(true);
  }

  // Simulated fetch: runs on mount and whenever the id changes.
  useEffect(() => {
    const timer = setTimeout(() => {
      setRoom(getRoomById(id) ?? null);
      setIsLoading(false);
    }, LOAD_DELAY_MS);
    return () => clearTimeout(timer);
  }, [id]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="sticky top-0 z-20 bg-white shadow-sm">
        <Navbar />
      </div>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-4 md:px-8 md:py-6">
        {isLoading ? (
          <RoomSkeleton />
        ) : !room ? (
          <RoomNotFound />
        ) : (
          <RoomDetails room={room} />
        )}
      </main>
    </div>
  );
};

export default RoomPage;
