"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Button } from "@/components/ui/links";
import { FormField, FormFeedback } from "./form-field";
import { serviceOptions, validateEnquiry, type EnquiryErrors, type EnquiryField } from "@/lib/forms/enquiry";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const fieldLabels: Record<EnquiryField, string> = { name: "Name", email: "Email", phone: "Phone", address: "Address or suburb", service: "Service", message: "Enquiry details" };

export function QuoteForm({ notice, phone, email, compact = false }: { notice: string; phone: string; email: string; compact?: boolean }) {
  const enhanced = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [reviewed, setReviewed] = useState(false);
  const summary = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Object.keys(errors).length) summary.current?.focus();
  }, [errors]);

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEnquiry(new FormData(event.currentTarget));
    setErrors(nextErrors);
    setReviewed(Object.keys(nextErrors).length === 0);
  }

  const errorProps = (field: EnquiryField) => ({ "aria-invalid": errors[field] ? true as const : undefined, "aria-describedby": errors[field] ? `quote-${field}-error` : undefined });

  const fields = {
    name: <FormField id="quote-name" label="Name" required error={errors.name}><input id="quote-name" name="name" autoComplete="name" required maxLength={100} {...errorProps("name")} /></FormField>,
    email: <FormField id="quote-email" label="Email" required error={errors.email}><input id="quote-email" name="email" type="email" autoComplete="email" required maxLength={254} {...errorProps("email")} /></FormField>,
    phone: <FormField id="quote-phone" label="Phone" error={errors.phone}><input id="quote-phone" name="phone" type="tel" autoComplete="tel" maxLength={25} {...errorProps("phone")} /></FormField>,
    address: <FormField id="quote-address" label="Property address or suburb" error={errors.address}><input id="quote-address" name="address" autoComplete="street-address" maxLength={200} {...errorProps("address")} /></FormField>,
    service: <FormField id="quote-service" label="Service" error={errors.service}><div className="select-wrap"><select id="quote-service" name="service" defaultValue="" {...errorProps("service")}><option value="">Please select</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></div></FormField>,
    message: <FormField id="quote-message" label="How can we help?" required error={errors.message}><textarea id="quote-message" name="message" rows={4} required minLength={10} maxLength={4000} {...errorProps("message")} /></FormField>,
  };

  return <div className={`quote-panel${compact ? " quote-panel--compact" : ""}`}>
    <h3 className="sr-only">Enquiry details</h3>
    <p className="form-preview-note" id="quote-preview-notice">{notice}</p>
    <p className="form-required-note">Fields marked * are required.</p>
    <noscript><p>Please call {phone} or email {email}. This preview form requires JavaScript and never sends enquiries.</p></noscript>
    <form onSubmit={check} onChange={() => { if (reviewed) setReviewed(false); }} noValidate method="post" aria-describedby="quote-preview-notice">
      {!!Object.keys(errors).length && <div className="error-summary" ref={summary} tabIndex={-1} role="alert"><p>Please check the following:</p><ul>{(Object.entries(errors) as [EnquiryField, string][]).map(([field, message]) => <li key={field}><a href={`#quote-${field}`} onClick={() => { const input = document.getElementById(`quote-${field}`); const group = input?.closest("details"); if (group) group.open = true; input?.focus(); }}>{fieldLabels[field]}: {message}</a></li>)}</ul></div>}
      <fieldset disabled={!enhanced} className="quote-fields"><legend className="sr-only">Tell us about your enquiry</legend>
        <div className="form-row">{fields.name}{compact ? fields.phone : fields.email}</div>
        {compact ? <>{fields.email}{fields.message}<details className="optional-enquiry-fields" open={!!(errors.address || errors.service)}><summary>Add a location or service <span className="optional">(optional)</span></summary><div className="optional-fields-body">{fields.address}{fields.service}</div></details></> : <><div className="form-row">{fields.phone}{fields.service}</div>{fields.address}{fields.message}</>}
        <Button className="form-submit" type="submit">Check enquiry details</Button>
      </fieldset>
      {reviewed && <FormFeedback state="notice" message={`Your details have been checked on this device. Nothing has been sent. Please call ${phone} or email ${email} to make your enquiry.`} />}
    </form>
  </div>;
}
