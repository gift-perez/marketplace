const KEY = "my-listings";

/** There are no accounts, so this browser remembers which listings it published. */
export function readMyListingIds(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function rememberListing(id: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify([id, ...readMyListingIds()].slice(0, 100)));
  } catch {
    // Storage can be blocked or full. The listing itself is already published.
  }
}
