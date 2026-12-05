import { business } from "@/lib/content/business";
import { QuoteForm } from "./quote-form";

// Both Contact and the popup use exactly the same form configuration.
export function ContactQuoteForm({ idPrefix = "quote" }: { idPrefix?: string }) {
  return <QuoteForm phone={business.phone.label} email={business.email.label}
    compact idPrefix={idPrefix} labels={{ name: "Your name", phone: "Phone number", email: "Email address", address: "Property address or suburb", service: "Service needed", message: "Tell us about the job" }} />;
}
