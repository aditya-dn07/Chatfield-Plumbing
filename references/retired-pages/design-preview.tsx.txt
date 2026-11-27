import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Button, ButtonLink, TextLink } from "@/components/ui/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { FormFeedback } from "@/components/forms/form-field";
import { QuoteForm } from "@/components/forms/quote-form";
import { ServiceIcon } from "@/components/visuals/icons";
import { WaterFlow } from "@/components/visuals/water-flow";
import { DrainagePattern, TemperatureMarkers } from "@/components/visuals/industry-details";
import { business } from "@/lib/content/business";

export const metadata = { title: "Local design-system preview | Chatfield", robots: { index: false, follow: false } };

export default function DesignPreview() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <main className="design-preview" id="main-content" tabIndex={-1}><section className="container preview-intro section"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Local design preview", href: "/design-preview/" }]} /><h1>Chatfield design system</h1><p>Local development review only. This page is unavailable in a production build. Feedback examples below do not represent sent enquiries.</p></section>
    <section className="container section"><SectionHeading eyebrow="Original blue · considered details" heading="A clear, connected visual language." /><p className="section-lead">Original branding, Manrope typography and generous spacing. One purpose per visual detail.</p><h3>Colour foundations</h3><ul className="preview-swatches">{["brand", "ink", "text", "muted", "water-wash", "water-detail"].map((token) => <li key={token}><span style={{ background: `var(--${token})` }} />{token}</li>)}</ul><h3>Actions</h3><div className="preview-controls"><ButtonLink href="#preview-form">Primary action</ButtonLink><ButtonLink href="#preview-form" variant="secondary">Secondary action</ButtonLink><TextLink href="#preview-form">Text link</TextLink><Button disabled>Disabled</Button><Button loading>Send enquiry</Button></div></section>
    <section className="container section"><SectionHeading eyebrow="Selective industry detail" heading="Water, fittings and flow." /><div className="preview-controls">{(["water", "drain", "flame", "hot-water", "tools", "bath"] as const).map((name) => <ServiceIcon key={name} name={name} />)}<DrainagePattern /><TemperatureMarkers /></div><div className="preview-water"><WaterFlow /></div></section>
    <section className="container section" id="preview-form"><SectionHeading eyebrow="Accessible feedback" heading="Clear at every step." /><p className="section-lead">These are visual examples only. The interactive form performs local validation and cannot send data.</p><FormFeedback state="pending" message="Example state: sending an enquiry…" /><FormFeedback state="success" message="Example state only: an enquiry has been accepted by a provider." /><FormFeedback state="error" message="Example state: delivery unavailable. Details should be retained for a retry." /><div style={{ maxWidth: "40rem", marginTop: "2rem" }}><QuoteForm notice="Preview only. No enquiry will be sent or stored." phone={business.phone.label} email={business.email.label} /></div></section>
  </main>;
}
