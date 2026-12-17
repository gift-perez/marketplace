"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="box m-4 px-6 py-16 text-center">
      <h1 className="text-2xl">This page didn&apos;t load</h1>
      <p className="mt-1 text-muted-foreground">Check your connection, then try again.</p>
      <Button onClick={retry} size="big" className="mt-6">
        Try again
      </Button>
    </main>
  );
}
