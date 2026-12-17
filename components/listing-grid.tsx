import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/listings";

export function ListingGrid({ children }: { children: React.ReactNode }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-7 xl:grid-cols-4 2xl:grid-cols-5">
      {children}
    </ul>
  );
}

export function ListingCard({ listing, priority }: { listing: Listing; priority: boolean }) {
  return (
    <li className="relative min-w-0">
      <div className="box hatch relative aspect-square overflow-hidden">
        <Image
          src={listing.image_url}
          alt=""
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 270px, (min-width: 640px) 33vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="px-2 pt-3">
        <p className="text-2xl leading-tight font-medium break-words">
          {formatPrice(listing.price)}
        </p>
        <Link
          href={`/item/${listing.id}`}
          className="mt-1 line-clamp-2 break-words after:absolute after:inset-0 after:rounded-box hover:underline focus-visible:outline-none focus-visible:after:ring-3 focus-visible:after:ring-ring"
        >
          {listing.title}
        </Link>
        {listing.location && <p className="truncate text-muted-foreground">{listing.location}</p>}
      </div>
    </li>
  );
}

export function ListingGridSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading listings</span>
      <ListingGrid>
        {Array.from({ length: 10 }, (_, index) => (
          <li key={index} className="motion-safe:animate-pulse">
            <div className="box hatch aspect-square" />
            <div className="mx-2 mt-4 h-6 w-20 rounded bg-muted" />
            <div className="mx-2 mt-2 h-4 w-28 rounded bg-muted" />
          </li>
        ))}
      </ListingGrid>
    </div>
  );
}
