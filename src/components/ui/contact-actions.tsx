import { ButtonLink } from "./links";
import { business } from "@/lib/content/business";

export function ContactActions({ quoteHref = "/contact-us/#quote" }: { quoteHref?: string }) {
  return <div className="contact-actions"><ButtonLink href={quoteHref}>Get a Quote</ButtonLink><ButtonLink href={business.phone.href} variant="secondary">{business.phone.label}</ButtonLink></div>;
}
