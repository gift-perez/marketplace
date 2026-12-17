import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function ListingNotFound() {
  return (
    <div className="box px-6 py-16 text-center">
      <h1 className="text-2xl">This listing isn&apos;t here</h1>
      <p className="mt-1 text-muted-foreground">It may have been removed, or the link is wrong.</p>
      <Link href="/" className={buttonVariants({ size: "big", className: "mt-6" })}>
        See all listings
      </Link>
    </div>
  );
}
