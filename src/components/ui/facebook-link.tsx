import { business } from "@/lib/content/business";

export function FacebookLink({ className }: { className: string }) {
  return <a className={className} href={business.facebook} aria-label="Find us on Facebook">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M15.5 3H18V0h-2.5C11.6 0 9 2.5 9 6.4V9H6v4h3v11h4V13h3.4l.6-4h-4V6.4C13 4.3 13.7 3 15.5 3Z"/></svg>
  </a>;
}
