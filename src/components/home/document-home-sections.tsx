import type { ReactNode } from "react";
import { ResponsiveImage as Image } from "@/components/ui/responsive-image";
import Link from "next/link";
import { ContactActions } from "@/components/ui/contact-actions";
import { SectionHeading } from "@/components/ui/section-heading";
import { Chevron, ServiceIcon } from "@/components/visuals/icons";
import { documentHomepage } from "@/lib/content/homepage-document";
import type { ContentImage } from "@/lib/content/types";
import { Bubbles, EdgePipe, SectionEmblem, WaterRibbon } from "@/components/visuals/section-accents";

type DocumentContent = typeof documentHomepage;

function CheckMark() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m5 12 4 4L19 6" /></svg>;
}

function DocumentHeading({ content, centered = false }: { content: { eyebrow: string; heading: string; description?: string }; centered?: boolean }) {
  return <div className={`document-heading${centered ? " document-heading--centered" : ""}`}>
    <SectionHeading eyebrow={content.eyebrow} heading={content.heading} icon={<SectionEmblem label={content.eyebrow} />} />
    {content.description && <p className="document-section-description">{content.description}</p>}
  </div>;
}

function DocumentPhoto({ image }: { image: ContentImage }) {
  return <figure className="document-photo"><div>
    <Image src={image.src} alt={image.alt} fill fetchPriority="low" quality={90} sizes="(max-width: 767px) 100vw, 50vw" style={{ objectPosition: image.position }} />
  </div></figure>;
}

export function DocumentSpecialists({ content }: { content: DocumentContent["specialists"] }) {
  return <section className="document-specialists document-section" aria-label={content.heading}><EdgePipe /><WaterRibbon /><div className="container document-split">
    <DocumentPhoto image={content.image} />
    <div className="document-copy"><DocumentHeading content={content} />
      <ul className="document-checklist">{content.points.map((point) => <li key={point}><CheckMark /><span>{point}</span></li>)}</ul>
      <ContactActions quoteHref={content.cta.href.startsWith("tel:")?"#quote":content.cta.href}/>
    </div>
  </div></section>;
}

export function DocumentServices({ content }: { content: DocumentContent["services"] }) {
  return <section className="document-services document-section" id="services" aria-label={content.heading}><div className="container">
    <DocumentHeading content={content} centered />
    <ul className="service-list">{content.items.map((service) => <li key={service.label}>
      <Link className="service-link" href={service.href}><ServiceIcon name={service.icon} /><span className="service-name">{service.label}</span><p className="service-summary">{service.description}</p><WaterRibbon /></Link>
    </li>)}</ul>
    <div className="document-centered-action"><ContactActions quoteHref={content.cta.href.startsWith("tel:")?"#quote":content.cta.href}/></div>
  </div></section>;
}

export function DocumentProblems({ content }: { content: DocumentContent["problems"] }) {
  return <section className="document-problems document-section" aria-label={content.heading}><Bubbles /><div className="container document-split">
    <div className="document-copy"><DocumentHeading content={content} />
      <ul className="document-problem-list">{content.items.map((item) => <li key={item}>{item}</li>)}</ul>
      <ContactActions quoteHref={content.cta.href.startsWith("tel:")?"#quote":content.cta.href}/>
    </div>
    <DocumentPhoto image={content.image} />
  </div></section>;
}

function ProcessStepIcon({ index }: { index: number }) {
  const paths = [
    "M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-6 4v-4H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM7 10h.1m4.9 0h.1m4.9 0h.1",
    "M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM7 10h6m-3-3v6",
    "M8 4H4v18h16V4h-4M8 2h8v5H8V2Zm-1 12 3 3 6-6",
    "m5 3 4 4-2 3-3-2-2-4a6 6 0 0 0 7 9l9 9 3-3-9-9a6 6 0 0 0-7-7Zm10 5 4-5 3 3-5 4M3 21l6-6",
    "M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6l-9-4Zm-4 10 3 3 5-6",
  ];
  return <svg className="process-step-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[index % paths.length]}/></svg>;
}

export function DocumentProcess({ content, enhanced = false, visual }: { content: DocumentContent["process"]; enhanced?: boolean; visual?: ReactNode }) {
  return <section className="document-process document-section" aria-label={content.heading}><div className="container document-process-layout">
    <div className="document-process-intro"><DocumentHeading content={content} />
      {visual ?? <svg className="process-pipe-illustration" viewBox="0 0 280 160" fill="none" aria-hidden="true" focusable="false">
        <path d="M20 94h115a28 28 0 0 0 28-28V48a22 22 0 0 1 22-22h33a22 22 0 0 1 22 22v36" stroke="#87b8df" strokeWidth="16" />
        <path d="M20 94h115a28 28 0 0 0 28-28V48a22 22 0 0 1 22-22h33a22 22 0 0 1 22 22v36" stroke="#e7f3fc" strokeWidth="10" />
        <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M41 84v20m8-20v20M128 84v20m8-20v20M230 79h20v8h-20zM78 84V66m-15 0h30m-15-6v12" /><circle cx="78" cy="66" r="4" fill="currentColor" />
        <path d="M240 103c-4 6-9 12-9 18a9 9 0 0 0 18 0c0-6-5-12-9-18Z" fill="#d9efff" />
        <path d="M106 121c1 9-9 11-9 20a9 9 0 0 0 17 3c4-8-2-13-4-16 0 5-3 6-4 8 2-6 1-11 0-15Z" fill="#e7f3fc" /></g>
      </svg>}
    </div>
    <ol className="document-process-list">{content.steps.map((step, index) => <li key={step.title}>
      <span className="document-step" aria-hidden="true">{enhanced ? <ProcessStepIcon index={index}/> : <SectionEmblem label={index === 0 ? "Common Questions" : index === 1 ? "Get Started" : "Local Specialists"} />}</span><div className="document-step-copy"><span className="document-step-number" aria-hidden="true">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></div>
    </li>)}</ol>
  </div></section>;
}

export function DocumentReasons({ content }: { content: DocumentContent["reasons"] }) {
  return <section className="document-reasons document-section" aria-label={content.heading}><WaterRibbon /><Bubbles /><div className="container">
    <DocumentHeading content={content} centered />
    <div className="document-reason-list">{content.items.map((item) => <article key={item.title}>
      <ServiceIcon name={item.icon} /><div><h3>{item.title}</h3><p>{item.description}</p></div>
    </article>)}</div>
    <div className="document-centered-action"><ContactActions quoteHref={content.cta.href.startsWith("tel:")?"#quote":content.cta.href}/></div>
  </div></section>;
}

export function DocumentAreas({ content }: { content: DocumentContent["areas"] }) {
  return <section className="document-areas document-section" id="service-areas" aria-label={content.heading}><div className="container document-split">
    <figure className="document-photo document-area-photo"><div><Image src={content.image.src} alt={content.image.alt} fill quality={90} sizes="(max-width: 767px) 100vw, 50vw" style={{ objectPosition: content.image.position }} /><WaterRibbon /></div>
    </figure>
    <div className="document-copy"><DocumentHeading content={content} />
      {content.paragraphs.map((paragraph) => <p className="document-area-paragraph" key={paragraph}>{paragraph}</p>)}
      <ul className="document-area-list" aria-label="Service areas">{content.places.map((place) => <li key={place}><SectionEmblem label="Service Areas" />{place}</li>)}</ul>
      <ContactActions quoteHref={content.cta.href.startsWith("tel:")?"#quote":content.cta.href}/>
    </div>
  </div></section>;
}

export function DocumentFAQ({ content, visual }: { content: DocumentContent["faq"]; visual?: ReactNode }) {
  return <section className="document-faq document-section" id="faqs" aria-label={content.heading}><WaterRibbon /><Bubbles /><Bubbles className="water-bubbles--left" /><div className="container">
    {visual ? <div className="inner-faq-heading"><DocumentHeading content={content}/>{visual}</div> : <DocumentHeading content={content} centered />}
    <div className="document-faq-list">{content.items.map((item) => <details name="homepage-common-questions" className="document-faq-item" key={item.question}>
      <summary><h3>{item.question}</h3><Chevron /></summary><div className="document-faq-answer"><p>{item.answer}</p></div>
    </details>)}</div>
  </div></section>;
}
