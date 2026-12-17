import Link from "next/link";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/categories";

/** A sidebar on wide screens and a scrolling row of tabs on small ones. */
export function CategoryNav({ active, search }: { active?: string; search?: string }) {
  return (
    <nav aria-labelledby="categories">
      <h2 id="categories" className="mb-4 text-2xl max-lg:sr-only">
        Categories
      </h2>
      <ul className="flex gap-1 max-lg:-mx-4 max-lg:overflow-x-auto max-lg:px-4 max-lg:py-1 max-lg:[scrollbar-width:none] sm:max-lg:-mx-8 sm:max-lg:px-8 lg:-ml-4 lg:flex-col lg:gap-0">
        {[{ slug: undefined, name: "All listings" }, ...CATEGORIES].map(({ slug, name }) => (
          <li key={name} className="shrink-0">
            <Link
              href={{
                pathname: "/",
                query: { ...(slug && { category: slug }), ...(search && { q: search }) },
              }}
              aria-current={slug === active ? "page" : undefined}
              className={cn(
                "block rounded-lg border-2 border-transparent px-3.5 py-2 hover:bg-muted lg:py-[3px]",
                slug === active && "hatch-selected border-white font-semibold",
              )}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
