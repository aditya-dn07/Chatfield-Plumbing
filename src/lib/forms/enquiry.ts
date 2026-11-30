export const serviceOptions = ["Plumbing", "Drainage", "Gasfitting", "Hot water", "Repairs and maintenance", "Bathroom renovations", "New build", "Light commercial", "Other"] as const;
export type EnquiryField = "name" | "email" | "phone" | "address" | "service" | "message";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

// Client preview validation only. Phase 7 must validate again on the server.
export function validateEnquiry(data: FormData): EnquiryErrors {
  const value = (field: EnquiryField) => String(data.get(field) ?? "").trim();
  const errors: EnquiryErrors = {};
  const name = value("name");
  const email = value("email");
  const phone = value("phone");
  const address = value("address");
  const services = data.getAll("service").map((service) => typeof service === "string" ? service.trim() : null);
  const message = value("message");

  if (!name || name.length > 100 || Array.from(name).some((character) => character.charCodeAt(0) < 32)) errors.name = "Enter your name (up to 100 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.email = "Enter a valid email address.";
  if (phone && (!/^[+\d()\s-]{7,25}$/.test(phone) || phone.replace(/\D/g, "").length < 7)) errors.phone = "Enter a phone number using 7 to 25 characters.";
  if (address.length > 200) errors.address = "Keep the address or suburb to 200 characters or fewer.";
  if (services.some((service) => service === null || (service !== "" && !(serviceOptions as readonly string[]).includes(service)))) errors.service = "Choose services from the list.";
  if (message.length < 10 || message.length > 4000) errors.message = "Tell us a little more (10 to 4,000 characters).";
  return errors;
}
