"use client";

import { Button } from "@/components/ui/links";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="mx-auto max-w-3xl space-y-4 p-8">
      <h1 className="text-3xl font-semibold">Unable to load this page</h1>
      <p>Please try loading the page again.</p>
      <Button type="button" onClick={retry}>
        Try again
      </Button>
    </main>
  );
}
