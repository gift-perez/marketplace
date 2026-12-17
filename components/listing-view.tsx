import { categoryName } from "@/lib/categories";

/** The photo beside its details, shared by the listing page and the create preview. */
export function ListingView({
  photo,
  title,
  price,
  listed,
  location,
  category,
  description,
  sellerEmail,
  heading: Heading = "h1",
  children,
}: {
  photo: React.ReactNode;
  title: string;
  price: string;
  listed: string;
  location?: string | null;
  category: string;
  description: string;
  sellerEmail: string;
  heading?: "h1" | "h3";
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(240px,300px)] lg:gap-12">
      <div className="box hatch relative aspect-square overflow-hidden md:sticky md:top-5 md:aspect-auto md:h-[min(80vh,820px)]">
        {photo}
      </div>
      <div className="min-w-0 break-words">
        <Heading className="text-3xl leading-tight">{title}</Heading>
        <p className="font-display text-3xl leading-tight">{price}</p>
        <p className="mt-5 text-lg leading-snug">
          Listed {listed}
          {location && (
            <>
              <br />
              in {location}
            </>
          )}
        </p>
        <p className="mt-6 whitespace-pre-line">{description}</p>
        <p className="mt-3 text-muted-foreground">{categoryName(category) ?? "Category"}</p>
        <div className="mt-8 text-lg leading-snug">
          <p>Seller information</p>
          <p>{sellerEmail}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
