import { FacebookLink } from "@/components/ui/facebook-link";
import type { ReactNode } from "react";
import { ResponsiveImage as Image } from "@/components/ui/responsive-image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink, TextLink } from "@/components/ui/links";
import { BusinessFactIcon, ContactIcon, ServiceIcon } from "@/components/visuals/icons";
import { SectionEmblem } from "@/components/visuals/section-accents";
import { WaterFlow } from "@/components/visuals/water-flow";
import { QuoteForm } from "@/components/forms/quote-form";
import { business } from "@/lib/content/business";
import type { HomeContent } from "@/lib/content/types";

function CircleArrow() {
  return <span className="home-link-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 12h12m-5-5 5 5-5 5" /></svg></span>;
}

export function Hero({ content, media }: { content: HomeContent["hero"]; media?: ReactNode }) {
  const facts = content.facts ?? [{ label: "Owner-led", icon: "owner" as const }, { label: `Established ${business.foundedYear}`, icon: "calendar" as const }, { label: "Wellington based", icon: "location" as const }];
  return <section className="hero" aria-labelledby="hero-title">
    <svg className="hero-clip-definitions" width="0" height="0" aria-hidden="true" focusable="false"><defs>
      <clipPath id="homepage-hero-curve" clipPathUnits="objectBoundingBox"><path d="M.34 0H1V1H0C.045 .69 .19 .22 .34 0Z" /></clipPath>
      <clipPath id="homepage-hero-curve-inset" clipPathUnits="objectBoundingBox"><path d="M.346 0H1V1H.006C.051 .69 .196 .22 .346 0Z" /></clipPath>
    </defs></svg>
    {!media && <div className="hero-image"><Image src={content.image.src} alt={content.image.alt} fill loading="eager" fetchPriority="high" decoding="async" quality={90} sizes="(max-width: 767px) 100vw, 56vw" style={{ objectPosition: content.image.position }} /></div>}
    <div className={`container hero-inner${media ? " hero-inner--collage" : ""}`}><div className="hero-copy"><p className="eyebrow hero-identifier">{content.facts && <SectionEmblem label="Local Plumbers" />}{content.identifier}</p><h1 id="hero-title">{content.heading.split("\n").map((line) => <span className="hero-heading-line" key={line}>{line.split(/(Wellington)/).map((part, index) => part === "Wellington" ? <span className="hero-place" key={index}>{part}</span> : part)}</span>)}</h1><p className="hero-description">{content.description}</p><div className="hero-actions"><ButtonLink href={content.primary.href}>{content.primary.label}</ButtonLink><ButtonLink href={content.secondary.href} variant="secondary">{content.secondary.label}</ButtonLink></div></div><ul className="hero-facts">{facts.map((fact) => <li key={fact.label}>{fact.icon === "plans" ? <ServiceIcon name="plans" /> : <BusinessFactIcon name={fact.icon} />}{fact.label}</li>)}</ul>{media}</div>
    <WaterFlow idPrefix="hero-water" />
  </section>;
}

export function ServicesOverview({ content }: { content: HomeContent["services"] }) {
  return <section className="services section" id="services" aria-labelledby="services-heading"><div className="container">
    <div className="section-intro"><div><p className="eyebrow">{content.eyebrow}</p><h2 id="services-heading">{content.heading}</h2></div><p>{content.introduction}</p></div>
    <ul className="service-list">{content.items.map((service) => <li key={service.icon}><Link className="service-link" href={service.href}><ServiceIcon name={service.icon} /><span className="service-name">{service.label}</span><p className="service-summary">{service.description}</p><CircleArrow /></Link></li>)}</ul>
    <div className="service-context"><p>From your home to your next project.</p><div>{content.additional.filter((link) => link.href !== "/residential-plumbing/").map((link, index) => <ButtonLink key={link.href} href={link.href} variant={index === 0 ? "primary" : "secondary"}>{link.label}</ButtonLink>)}</div></div>
  </div></section>;
}

export function AboutChatfield({ content }: { content: HomeContent["about"] }) {
  return <section className="about section" aria-label="About Chatfield"><div className="container about-grid">
    <figure className="about-image"><div><Image src={content.image.src} alt={content.image.alt} fill quality={90} sizes="(max-width: 767px) 100vw, 50vw" style={{ objectPosition: content.image.position }} /></div><figcaption>Illustrative workmanship detail · not a team portrait</figcaption></figure>
    <div className="about-copy">
      <SectionHeading eyebrow={content.eyebrow} heading={content.heading} />
      {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <dl className="differentiators">{content.differentiators.map((item) => <div key={item.title}>
        <BusinessFactIcon name={item.icon} /><div><dt>{item.title}</dt><dd>{item.description}</dd></div>
      </div>)}</dl>
      <ButtonLink href={content.cta.href} variant="secondary">{content.cta.label}</ButtonLink>
    </div>
  </div></section>;
}

export function ServiceFocus({ content }: { content: HomeContent["detail"] }) {
  return <section className="service-focus section"><div className="container">
    <div className="section-intro"><div><p className="eyebrow">{content.eyebrow}</p><h2>{content.heading}</h2></div><ButtonLink href="/services/" variant="secondary">Explore all services</ButtonLink></div>
    <div className="service-photo-grid">{content.items.map((item) => <article key={item.title}>
      <Link className="service-photo-link" href={item.link.href} aria-label={item.link.label}>
        <div className={`service-photo${item.image.width <= 384 ? " service-photo--native" : ""}`}><Image src={item.image.src} alt={item.image.alt} fill quality={90} sizes="(max-width: 767px) 100vw, 420px" style={{ objectPosition: item.image.position }} /></div>
        <div className="service-photo-copy"><h3>{item.title}</h3><p>{item.description}</p><CircleArrow /></div>
      </Link>
    </article>)}</div>
    <p className="service-photo-note">{content.introduction}</p>
  </div></section>;
}

export function RecentWork({ content }: { content: HomeContent["work"] }) {
  const entries = content.entries.filter((entry) => entry.approved && entry.image.provenance === "verified-project");
  if (!entries.length) return null;
  return <section className="recent-work section"><div className="container"><div className="section-intro"><div><h2>{content.heading}</h2><p>{content.introduction}</p></div><TextLink href={content.cta.href}>{content.cta.label}</TextLink></div><div className="work-gallery">{entries.slice(0, 3).map((entry) => <figure key={entry.id}><Link href={content.cta.href}><Image src={entry.image.src} alt={entry.image.alt} width={entry.image.width} height={entry.image.height} sizes="(max-width: 767px) 100vw, 40vw" /><figcaption>{entry.caption}</figcaption></Link></figure>)}</div></div></section>;
}

export function HomeCapabilities({ content, overview }: { content: HomeContent["capabilities"]; overview: HomeContent["services"]["items"] }) {
  const serviceOrder = ["home-plumbing", "home-drainage", "home-gasfitting", "home-hot-water", "home-maintenance"];
  const iconById = { "home-plumbing": "water", "home-drainage": "drain", "home-gasfitting": "flame", "home-hot-water": "hot-water", "home-maintenance": "tools" } as const;
  const items = serviceOrder.flatMap((id) => content.items.filter((item) => item.id === id));
  return <section className="home-capabilities section" aria-labelledby="capabilities-heading"><div className="container">
    <div className="section-intro"><div><p className="eyebrow">{content.eyebrow}</p><h2 id="capabilities-heading">{content.heading}</h2></div><p>{content.introduction}</p></div>
    <div className="home-capability-list">{items.map((item) => {
      const icon = iconById[item.id as keyof typeof iconById];
      return <article className="home-capability" id={item.id} key={item.id}>
      <ServiceIcon name={icon} /><h3>{item.title}</h3>
      <p className="capability-summary">{overview.find((service) => service.icon === icon)?.description}</p>
      <TextLink href={item.link.href}>{item.link.label}</TextLink>
      <details className="capability-details"><summary><span>View full service details<span className="sr-only"> for {item.title}</span></span></summary>
      <div className="home-capability-copy">{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {item.services.length > 0 && <ul>{item.services.map((service) => <li key={service}>{service}</li>)}</ul>}
      </div></details>
    </article>;})}</div>
  </div></section>;
}

export function ServiceArea({ content }: { content: HomeContent["areas"] }) {
  return <section className="service-area"><div className="area-copy"><SectionHeading eyebrow={content.eyebrow} heading={content.heading} /><p>{content.description}</p><ButtonLink href={content.cta.href}>{content.cta.label}</ButtonLink></div><figure className="area-image"><div><Image src={content.image.src} alt={content.image.alt} fill quality={90} sizes="(max-width: 767px) 100vw, 60vw" style={{ objectPosition: content.image.position }} /></div><figcaption>Wellington panorama (2010): <a href={content.image.creditUrl}>{content.image.credit}</a> · <a href={content.image.licenceUrl}>{content.image.licence}</a> · cropped for display</figcaption></figure></section>;
}

export function QuoteSection({ content, compact = false }: { content: HomeContent["quote"]; compact?: boolean }) {
  return <section className="quote section" id="quote"><div className="container quote-grid"><div className="quote-copy"><SectionHeading eyebrow={content.eyebrow} heading={content.heading} icon={content.eyebrow === "Get Started" ? <SectionEmblem label="Get Started" /> : undefined} /><p>{content.introduction}</p><address className="quote-contacts"><a href={business.phone.href}><ContactIcon name="phone" /><span>{business.phone.label}</span></a><a href={business.email.href}><ContactIcon name="email" /><span>{business.email.label}</span></a></address><p className="quote-hours"><span className="contact-hour-line"><ContactIcon name="clock" /><span>{business.hours}</span></span><span className="contact-hour-line"><ContactIcon name="location" /><span>{business.region}, New Zealand</span></span></p>{content.eyebrow === "Get Started" && <FacebookLink className="quote-social"/>}</div><QuoteForm notice={compact ? "Local preview only. Check your details here; please call or email to send an enquiry." : content.previewNotice} phone={business.phone.label} email={business.email.label} compact={compact} /></div></section>;
}
