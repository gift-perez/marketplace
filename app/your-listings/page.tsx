import type { Metadata } from "next";
import { MyListings } from "@/components/my-listings";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "Your listings" };

export default function YourListingsPage() {
  return (
    <PageShell>
      <h1 className="text-3xl">Your listings</h1>
      <p className="mt-1 mb-6 text-muted-foreground">Everything published from this browser.</p>
      <MyListings />
    </PageShell>
  );
}
