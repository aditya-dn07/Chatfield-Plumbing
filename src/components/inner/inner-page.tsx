import { ResponsiveImage as Image } from "@/components/ui/responsive-image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ButtonLink, TextLink } from "@/components/ui/links";
import { DrainagePattern, TemperatureMarkers } from "@/components/visuals/industry-details";
import { ServiceIcon } from "@/components/visuals/icons";
import { Bubbles, EdgePipe, FooterTap, SectionEmblem, WaterRibbon } from "@/components/visuals/section-accents";
import { WaterFlow } from "@/components/visuals/water-flow";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhotoCredits } from "@/components/ui/photo-credits";
import { QuoteSection } from "@/components/home/home-sections";
import { business, serviceNavigation } from "@/lib/content/business";
import { homepage } from "@/lib/content/homepage";
import { innerPages, type InnerPageContent, type PageTopic } from "@/lib/content/inner-pages";
import type { ContentLink, ServiceIconName } from "@/lib/content/types";

const pageIcons: Record<InnerPageContent["kind"], ServiceIconName> = { services:"water", residential:"water", commercial:"building", bathrooms:"bath", maintenance:"tools", "new-builds":"plans", gas:"flame", about:"building", gallery:"plans", contact:"tools" };

export function pageBreadcrumbs(page: InnerPageContent): ContentLink[] {
  return [
    { label: "Home", href: "/" },
    ...(page.service ? [{ label: "Services", href: "/services/" as const }] : []),
    { label: page.label, href: `/${page.slug}/` },
  ];
}

function PagePhoto({ page, wide = false, priority = false }: { page: InnerPageContent; wide?: boolean; priority?: boolean }) {
  if (!page.image) return null;
  const image = page.image;
  return (
    <figure className={`inner-photo ${wide ? "inner-photo--wide" : ""}`}>
      <div>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} quality={90} preload={priority}
          sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1439px) 46vw, 608px"
          style={{ objectPosition: image.position }} />
      </div>
    </figure>
  );
}

function Intro({ page }: { page: InnerPageContent }) {
  const fixture = homepage.detail.items.find((item) => item.image.provenance === "licensed-service-image")?.image;
  const introImage = page.image ?? (page.kind === "services" && fixture ? { ...fixture, caption: "Illustrative fixture photograph · Zulfugar Karimov / Pexels." } : undefined);
  const split = !!introImage && page.kind !== "about";
  return (
    <section className={`page-intro page-intro--${page.kind}`} aria-labelledby="page-title">
      {!split && page.kind !== "gas" && <EdgePipe className="inner-intro-pipe" />}
      <div className="container">
        <Breadcrumbs items={pageBreadcrumbs(page)} />
        <div className={`page-intro-body ${split ? "page-intro-body--split" : ""}`}>
          <div>
            <p className="eyebrow"><ServiceIcon name={pageIcons[page.kind]} />{page.eyebrow}</p>
            <h1 id="page-title">{page.heading.split("\n").map((line, index) => <span className={index > 0 ? "inner-title-accent" : undefined} key={line}>{line}{" "}</span>)}</h1>
            <p className="page-lead">{page.introduction}</p>
            {page.service && <div className="page-actions">
              {page.kind === "maintenance"
                ? <a className="button button--primary" href={business.phone.href}>Call {business.phone.label}</a>
                : <ButtonLink href="/contact-us/#quote">{page.cta.label}</ButtonLink>}
              <ButtonLink variant="secondary" href={page.kind === "maintenance" ? "/contact-us/#quote" : "#details"}>
                {page.kind === "maintenance" ? "Enquire online" : "Explore the service"}
              </ButtonLink>
            </div>}
            {!page.service && <div className="page-actions">
              {page.kind === "contact" ? <>
                <ButtonLink href={business.phone.href}>Call {business.phone.label}</ButtonLink>
                <ButtonLink href={business.email.href} variant="secondary">Email Chatfield</ButtonLink>
              </> : <>
                <ButtonLink href="/contact-us/#quote">{page.cta.label}</ButtonLink>
                <ButtonLink href={page.kind === "services" ? "#details" : page.kind === "about" ? "#story" : "/services/"} variant="secondary">{page.kind === "about" ? "Our story" : "Explore our services"}</ButtonLink>
              </>}
            </div>}
            {page.kind === "maintenance" && <p className="availability-note">Office hours · {business.hours}</p>}
          </div>
          {split && <PagePhoto page={{ ...page, image: introImage }} priority />}
          {page.kind === "gas" && !split && <div className="gas-intro-mark"><ServiceIcon name="flame" /></div>}
        </div>
      </div>
      <WaterFlow idPrefix={`inner-intro-${page.slug}`} />
    </section>
  );
}

function Topic({ topic, temperature = false, icon }: { topic: PageTopic; temperature?: boolean; icon?: ServiceIconName }) {
  return (
    <section className="inner-topic" id={topic.id} aria-labelledby={`${topic.id}-heading`}>
      {icon ? <div className="topic-heading"><ServiceIcon name={icon} /><h2 id={`${topic.id}-heading`}>{topic.heading}</h2></div> : <h2 id={`${topic.id}-heading`}>{topic.heading}</h2>}
      <div className="topic-copy">
        {topic.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {topic.items && <ul className="capability-list">{topic.items.map((item) => <li key={item}>{item}</li>)}</ul>}
        {temperature && <TemperatureMarkers />}
        {topic.link && <TextLink href={topic.link.href}>{topic.link.label}</TextLink>}
      </div>
    </section>
  );
}

function ServiceDirectory() {
  const icons: Record<string, ServiceIconName> = { residential: "water", commercial: "building", bathrooms: "bath", maintenance: "tools", "new-builds": "plans", gas: "flame" };
  return (
    <section className="container service-directory-section" aria-labelledby="directory-heading">
      <div className="inner-directory-heading"><p className="eyebrow"><SectionEmblem label="Our Services" />Our Services</p><h2 id="directory-heading">Find the right service.</h2><p>For your home, your premises or the next thing you’re building.</p></div>
      <ul className="service-directory">
        {serviceNavigation.map((link) => {
          const service = innerPages.find((page) => `/${page.slug}/` === link.href);
          return <li key={link.href}><Link href={link.href}><ServiceIcon name={icons[service?.kind ?? ""] ?? "water"} /><h3>{link.label}</h3><p>{service?.introduction}</p><span className="directory-action">Explore this service <span aria-hidden="true">→</span></span><WaterRibbon /></Link></li>;
        })}
      </ul>
    </section>
  );
}

function ServicesBody({ page }: { page: InnerPageContent }) {
  const topicIcons: Record<string, ServiceIconName> = { plumbing: "water", drainage: "drain", "hot-water": "hot-water", spouting: "roof" };
  return <>
    <ServiceDirectory />
    <nav className="container topic-jump-links" aria-label="Service topics">
      <span>Explore the systems</span>
      <a href="#plumbing">Plumbing</a><a href="#drainage">Drainage</a><a href="#hot-water">Hot water</a><a href="#spouting">Spouting</a>
    </nav>
    <div className="hub-topics" id="details">
      {page.topics.map((topic) => <div className="hub-topic" key={topic.id}><div className="container">
        {topic.id === "drainage" && <DrainagePattern />}
        <Topic topic={topic} icon={topicIcons[topic.id]} />
        {topic.id === "hot-water" && <TemperatureMarkers />}
      </div></div>)}
    </div>
  </>;
}

function ServiceBody({ page }: { page: InnerPageContent }) {
  return <>
    <div className={`service-detail-section service-detail-section--${page.kind}`}><Bubbles /><div className={`container section service-body service-body--${page.kind}`} id="details">
      {page.kind === "gas" && <p className="service-body-intro">From selecting a hot-water system to connecting an appliance, start with the requirements of your property.</p>}
      <div className="service-topics">{page.topics.map((topic) => <Topic topic={topic} key={topic.id} icon={topic.id.includes("water") || topic.id === "cylinders" ? "hot-water" : topic.id.includes("drain") || topic.id === "blockages" ? "drain" : pageIcons[page.kind]} temperature={page.kind === "residential" && topic.id === "water-systems"} />)}</div>
    </div></div>
  </>;
}

function AboutBody({ page }: { page: InnerPageContent }) {
  return <>
    <div className="container about-page-story section">
      <PagePhoto page={page} wide />
      <div>{page.topics.map((topic) => <Topic topic={topic} key={topic.id} />)}</div>
    </div>
    <div className="about-region"><div className="container">
      <div className="about-region-copy"><p className="eyebrow"><SectionEmblem label="Service Areas" />Our part of the world</p><p>Homes. Working spaces.<br /><span>The Wellington region.</span></p></div>
      <figure className="about-region-visual"><div><Image src={homepage.areas.image.src} alt={homepage.areas.image.alt} fill quality={90} sizes="(max-width: 767px) 100vw, 55vw" style={{ objectPosition: homepage.areas.image.position }} /><WaterRibbon /></div></figure>
    </div></div>
  </>;
}

function GalleryBody({ page }: { page: InnerPageContent }) {
  const entries = homepage.work.entries.filter((entry) => entry.approved && entry.image.provenance === "verified-project");
  return <section className="container gallery-content" aria-labelledby="gallery-heading">
    {entries.length ? <>
      <h2 id="gallery-heading">A closer look at the work.</h2>
      <div className="work-gallery">{entries.map((entry) => <figure key={entry.id}>
        <a href={entry.image.src} aria-label={`Open photograph: ${entry.caption}`}>
          <Image src={entry.image.src} alt={entry.image.alt} width={entry.image.width} height={entry.image.height} sizes="(max-width: 767px) 100vw, 40vw" />
        </a><figcaption>{entry.caption}</figcaption>
      </figure>)}</div>
    </> : <div className="gallery-empty">
      <p className="eyebrow"><ServiceIcon name="plans" />Project photography</p>
      <h2 id="gallery-heading">No project photographs are currently published here.</h2>
      <p>For information about the work we offer, explore our plumbing, drainage and gasfitting services or get in touch about your project.</p>
      <ButtonLink href={page.related[0].href} variant="secondary">{page.related[0].label}</ButtonLink>
    </div>}
  </section>;
}

function ContactBody({ page }: { page: InnerPageContent }) {
  return <>
    <QuoteSection content={{ ...homepage.quote, eyebrow: "Get Started", heading: page.cta.heading, introduction: page.cta.description }} compact />
    <div className="contact-privacy"><div className="container">
      {page.topics.map((topic) => <Topic key={topic.id} topic={topic} />)}
      <PhotoCredits />
    </div></div>
  </>;
}

function RelatedServices({ links }: { links: ContentLink[] }) {
  if (!links.length) return null;
  return <nav className="container related-services" aria-label="Related services"><h2>You may also need</h2><ul>
    {links.map((link, index) => <li key={link.href}><ButtonLink href={link.href} variant={links.length === 2 && index === 0 ? "primary" : "secondary"}>{link.label}</ButtonLink></li>)}
  </ul></nav>;
}

function PageCTA({ page }: { page: InnerPageContent }) {
  return <section className="inner-cta"><Bubbles /><div className="container inner-cta-body">
    <div><SectionHeading eyebrow="Get Started" heading={page.cta.heading} icon={<SectionEmblem label="Get Started" />} /><p>{page.cta.description}</p></div>
    <div className="inner-cta-actions"><ButtonLink href="/contact-us/#quote">{page.cta.label}</ButtonLink><a className="button button--secondary" href={business.phone.href}>Or call {business.phone.label}</a></div>
  </div></section>;
}

export function InnerPage({ page }: { page: InnerPageContent }) {
  return <>
    <Intro page={page} />
    {page.kind === "services" ? <ServicesBody page={page} />
      : page.kind === "about" ? <AboutBody page={page} />
      : page.kind === "gallery" ? <GalleryBody page={page} />
      : page.kind === "contact" ? <ContactBody page={page} />
      : <ServiceBody page={page} />}
    {page.kind !== "contact" && <>
      {page.kind !== "gallery" && <RelatedServices links={page.related} />}
      <PageCTA page={page} />
    </>}
    <div className="inner-footer-waterline" aria-hidden="true"><WaterFlow idPrefix={`inner-footer-${page.slug}`} /><FooterTap /></div>
  </>;
}
