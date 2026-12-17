import { cache, Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ListingView } from "@/components/listing-view";
import { MessageForm } from "@/components/message-form";
import { PageShell } from "@/components/page-shell";
import { formatPrice, timeAgo } from "@/lib/format";
import { fetchListing } from "@/lib/listings";

const getListing = cache(fetchListing);

type Props = PageProps<"/item/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getListing((await params).id);
  if (!listing) return { title: "Listing not found" };
  const title = `${listing.title}, ${formatPrice(listing.price)}`;
  const description = listing.description.slice(0, 160);
  return {
    title,
    description,
    openGraph: { title, description, images: [listing.image_url] },
  };
}

export default function ItemPage({ params }: Props) {
  return (
    <PageShell>
      <Suspense fallback={<ItemSkeleton />}>
        <Item params={params} />
      </Suspense>
    </PageShell>
  );
}

async function Item({ params }: Pick<Props, "params">) {
  const listing = await getListing((await params).id);
  if (!listing) notFound();

  return (
    <ListingView
      photo={
        <Image
          src={listing.image_url}
          alt={`Photo of ${listing.title}`}
          fill
          preload
          sizes="(min-width: 1500px) 1090px, (min-width: 768px) 65vw, 100vw"
          className="bg-muted object-contain"
        />
      }
      title={listing.title}
      price={formatPrice(listing.price)}
      listed={timeAgo(listing.created_at)}
      location={listing.location}
      category={listing.category}
      description={listing.description}
      sellerEmail={listing.seller_email}
    >
      <MessageForm
        key={listing.id}
        listingId={listing.id}
        title={listing.title}
        sellerEmail={listing.seller_email}
      />
    </ListingView>
  );
}

function ItemSkeleton() {
  return (
    <div
      role="status"
      className="grid gap-6 motion-safe:animate-pulse md:grid-cols-[minmax(0,1fr)_minmax(240px,300px)] lg:gap-12"
    >
      <span className="sr-only">Loading listing</span>
      <div className="box hatch aspect-square md:aspect-auto md:h-[min(80vh,820px)]" />
      <div>
        <div className="h-7 w-3/4 rounded bg-muted" />
        <div className="mt-3 h-7 w-24 rounded bg-muted" />
        <div className="mt-5 h-4 w-40 rounded bg-muted" />
      </div>
    </div>
  );
}
