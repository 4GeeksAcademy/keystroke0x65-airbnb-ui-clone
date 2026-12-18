"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import ListingGrid from "@/components/ListingGrid";
import Navbar from "@/components/Navbar";
import { categories } from "@/data/categories";
import { rooms } from "@/data/rooms";
import type { Listing } from "@/types/listing";

const LOAD_DELAY_MS = 1000;

const HomePage = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulated fetch: runs once on mount.
  useEffect(() => {
    const timer = setTimeout(() => {
      setListings(rooms);
      setIsLoading(false);
    }, LOAD_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const needle = query.trim().toLowerCase();
  const visible = listings.filter(
    (listing) =>
      (activeCategory === null || listing.categoryId === activeCategory) &&
      (needle === "" ||
        listing.title.toLowerCase().includes(needle) ||
        listing.location.toLowerCase().includes(needle)),
  );

  return (
    <div className="flex flex-1 flex-col">
      <div className="sticky top-0 z-20 bg-white shadow-sm">
        <Navbar query={query} onQueryChange={setQuery} />
        <CategoryFilter
          categories={categories}
          activeId={activeCategory}
          onChange={setActiveCategory}
        />
      </div>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-8 md:py-8">
        <h1 className="mb-4 text-xl font-semibold text-neutral-900 md:mb-6 md:text-2xl">
          Stays for you
        </h1>
        <ListingGrid listings={visible} isLoading={isLoading} />
        <div className="mt-10 flex justify-center">
          <Link
            href="/catalog"
            className="rounded-lg border border-neutral-900 px-6 py-3 text-sm font-semibold hover:bg-neutral-100"
          >
            Show all stays
          </Link>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
