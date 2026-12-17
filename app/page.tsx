import { Suspense } from "react";
import Link from "next/link";
import { CategoryNav } from "@/components/category-nav";
import { ListingCard, ListingGrid, ListingGridSkeleton } from "@/components/listing-grid";
import { Logo } from "@/components/logo";
import { SearchForm } from "@/components/search-form";
import { buttonVariants } from "@/components/ui/button";
import { categoryName } from "@/lib/categories";
import { fetchListings } from "@/lib/listings";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 40;

type Filter = { category?: string; search?: string; limit: number };

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<Browse filter={{ limit: PAGE_SIZE }} loading />}>
      <FilteredBrowse searchParams={searchParams} />
    </Suspense>
  );
}

async function FilteredBrowse({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const { category, q, show } = await searchParams;
  const limit = Math.trunc(Number(show));
  return (
    <Browse
      filter={{
        category: typeof category === "string" && categoryName(category) ? category : undefined,
        search: typeof q === "string" ? q.trim().slice(0, 100) || undefined : undefined,
        limit: limit > PAGE_SIZE ? Math.min(limit, 900) : PAGE_SIZE,
      }}
    />
  );
}

function Browse({ filter, loading = false }: { filter: Filter; loading?: boolean }) {
  const { category, search } = filter;
  const place = category ? categoryName(category) : undefined;
  const heading = search ? `Results for “${search}”` : (place ?? "Today's picks");

  return (
    <div className="mx-auto max-w-[1560px] px-4 pt-5 pb-16 sm:px-8 lg:grid lg:grid-cols-[230px_1fr] lg:gap-9">
      <div className="mb-5 grid grid-cols-1 content-start gap-5 lg:gap-8">
        <header className="flex items-center justify-between">
          <Logo />
          <CreateLink className="lg:hidden" />
        </header>
        <div className="grid gap-3">
          <SearchForm category={category} search={search} />
          <CreateLink className="max-lg:hidden" />
        </div>
        <CategoryNav active={category} search={search} />
      </div>
      <main className="min-w-0 lg:pt-[70px]">
        <div className="mb-5">
          <h1 className="text-2xl break-words">{heading}</h1>
          {search && place && <p className="text-muted-foreground">in {place}</p>}
        </div>
        {loading ? (
          <ListingGridSkeleton />
        ) : (
          <Suspense key={`${category}/${search}`} fallback={<ListingGridSkeleton />}>
            <Results filter={filter} />
          </Suspense>
        )}
      </main>
    </div>
  );
}

function CreateLink({ className }: { className: string }) {
  return (
    <Link
      href="/create"
      className={cn(buttonVariants(), "h-12 rounded-2xl px-4 font-display text-lg", className)}
    >
      Create new listing
    </Link>
  );
}

async function Results({ filter }: { filter: Filter }) {
  const { listings, hasMore } = await fetchListings(filter);

  if (listings.length === 0) {
    const filtered = filter.category || filter.search;
    return (
      <div className="box px-6 py-16 text-center">
        <p className="font-display text-2xl">
          {filter.search ? "Nothing matches that search" : "Nothing for sale here yet"}
        </p>
        <p className="mt-1 text-muted-foreground">
          {filter.search
            ? "Try fewer words, or look in every category."
            : "List something and it shows up here."}
        </p>
        <Link
          href={filtered ? "/" : "/create"}
          className={buttonVariants({ size: "big", className: "mt-6" })}
        >
          {filtered ? "See all listings" : "Create new listing"}
        </Link>
      </div>
    );
  }

  return (
    <>
      <ListingGrid>
        {listings.map((listing, index) => (
          <ListingCard key={listing.id} listing={listing} priority={index < 5} />
        ))}
      </ListingGrid>
      {hasMore && (
        <div className="mt-10 text-center">
          <Link
            href={{
              pathname: "/",
              query: {
                ...(filter.category && { category: filter.category }),
                ...(filter.search && { q: filter.search }),
                show: filter.limit + PAGE_SIZE,
              },
            }}
            scroll={false}
            className={buttonVariants({ size: "big" })}
          >
            Show more
          </Link>
        </div>
      )}
    </>
  );
}
