import { ButtonLink } from "@/components/ui/links";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 p-8">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p>The page you are looking for is not available.</p>
      <ButtonLink href="/">Return to homepage</ButtonLink>
    </main>
  );
}
