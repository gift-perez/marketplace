"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ListingCard, ListingGrid, ListingGridSkeleton } from "@/components/listing-grid";
import { buttonVariants } from "@/components/ui/button";
import { fetchListingsById, type Listing } from "@/lib/listings";
import { readMyListingIds } from "@/lib/my-listings";

export function MyListings() {
  const [listings, setListings] = useState<Listing[] | "loading" | "failed">("loading");

  useEffect(() => {
    let current = true;
    async function load() {
      const ids = readMyListingIds();
      return ids.length ? fetchListingsById(ids) : [];
    }
    load().then(
      (found) => current && setListings(found),
      () => current && setListings("failed"),
    );
    return () => {
      current = false;
    };
  }, []);

  if (listings === "loading") return <ListingGridSkeleton />;
  if (listings === "failed") {
    return (
      <p className="notice-error">
        Your listings didn&apos;t load. Check your connection and refresh the page.
      </p>
    );
  }
  if (listings.length === 0) {
    return (
      <div className="box px-6 py-16 text-center">
        <p className="font-display text-2xl">You haven&apos;t listed anything yet</p>
        <Link href="/create" className={buttonVariants({ size: "big", className: "mt-6" })}>
          Create new listing
        </Link>
      </div>
    );
  }
  return (
    <ListingGrid>
      {listings.map((listing, index) => (
        <ListingCard key={listing.id} listing={listing} priority={index < 5} />
      ))}
    </ListingGrid>
  );
}
