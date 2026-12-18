"use client";

import { useEffect, useState } from "react";
import ListingGrid from "@/components/ListingGrid";
import MapPlaceholder from "@/components/MapPlaceholder";
import Navbar from "@/components/Navbar";
import ResultsHeader from "@/components/ResultsHeader";
import { rooms } from "@/data/rooms";
import type { Listing, SortOrder } from "@/types/listing";

const LOAD_DELAY_MS = 1000;

const CatalogPage = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("price-asc");

  // Simulated fetch: runs once on mount.
  useEffect(() => {
    const timer = setTimeout(() => {
      setListings(rooms);
      setIsLoading(false);
    }, LOAD_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const needle = query.trim().toLowerCase();
  const matches = listings.filter(
    (listing) =>
      needle === "" ||
      listing.title.toLowerCase().includes(needle) ||
      listing.location.toLowerCase().includes(needle),
  );
  // Sort a copy so the state array is never mutated.
  const visible = [...matches].sort((a, b) =>
    sortOrder === "price-asc"
      ? a.pricePerNight - b.pricePerNight
      : b.pricePerNight - a.pricePerNight,
  );

  return (
    <div className="flex flex-1 flex-col">
      <div className="sticky top-0 z-20 bg-white shadow-sm">
        <Navbar query={query} onQueryChange={setQuery} />
      </div>
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-6 md:grid md:grid-cols-[3fr_2fr] md:items-start md:gap-8 md:px-8">
        <section aria-label="Results">
          <ResultsHeader
            count={visible.length}
            isLoading={isLoading}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />
          <ListingGrid listings={visible} isLoading={isLoading} columns={2} />
        </section>
        <aside className="md:sticky md:top-24">
          <MapPlaceholder />
        </aside>
      </main>
    </div>
  );
};

export default CatalogPage;
