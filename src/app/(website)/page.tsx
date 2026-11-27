import type { Metadata } from "next";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import { documentHomepage as homepage } from "@/lib/content/homepage-document";
import { WaterFlow } from "@/components/visuals/water-flow";
import { FooterTap } from "@/components/visuals/section-accents";
import { business } from "@/lib/content/business";
import { Hero, QuoteSection } from "@/components/home/home-sections";
import { DocumentSpecialists, DocumentServices, DocumentProblems, DocumentProcess, DocumentReasons, DocumentAreas, DocumentFAQ } from "@/components/home/document-home-sections";

export const metadata: Metadata = {
  title: homepage.seo.title,
  description: homepage.seo.description,
  alternates: { canonical: `${business.canonicalOrigin}/` },
  openGraph: { type: "website", locale: "en_NZ", url: `${business.canonicalOrigin}/`, siteName: business.name, ...homepage.seo, images: [{ url: `${business.canonicalOrigin}${homepage.hero.image.src}`, width: homepage.hero.image.width, height: homepage.hero.image.height, alt: homepage.hero.image.alt }] },
  twitter: { card: "summary_large_image", ...homepage.seo, images: [`${business.canonicalOrigin}${homepage.hero.image.src}`] },
};

export default function HomePage() {
  // Register the LCP request in the server pass, before client-component
  // hydration and header image discovery. The responsive URL is unchanged.
  const { props: heroImage } = getImageProps({ src: homepage.hero.image.src, alt: homepage.hero.image.alt, fill: true, quality: 90, sizes: "(max-width: 767px) 100vw, 56vw" });
  preload(heroImage.src, { as: "image", imageSrcSet: heroImage.srcSet, imageSizes: heroImage.sizes, fetchPriority: "high" });
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": `${business.canonicalOrigin}/#organization`, name: business.legalName, url: `${business.canonicalOrigin}/`, logo: `${business.canonicalOrigin}${business.logo.src}`, telephone: business.phone.href.slice(4), email: business.email.label, areaServed: business.region },
    { "@type": "WebSite", "@id": `${business.canonicalOrigin}/#website`, url: `${business.canonicalOrigin}/`, name: business.name, inLanguage: "en-NZ", publisher: { "@id": `${business.canonicalOrigin}/#organization` } },
    { "@type": "WebPage", "@id": `${business.canonicalOrigin}/#webpage`, url: `${business.canonicalOrigin}/`, name: homepage.seo.title, description: homepage.seo.description, inLanguage: "en-NZ", isPartOf: { "@id": `${business.canonicalOrigin}/#website` } },
  ] };
  return <main id="main-content" tabIndex={-1} className="home-page document-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\u003c") }} />
    <Hero content={homepage.hero} />
    <DocumentSpecialists content={homepage.specialists} />
    <DocumentServices content={homepage.services} />
    <DocumentProblems content={homepage.problems} />
    <DocumentProcess content={homepage.process} />
    <DocumentReasons content={homepage.reasons} />
    <DocumentAreas content={homepage.areas} />
    <DocumentFAQ content={homepage.faq} />
    <QuoteSection content={homepage.quote} compact />
    <div className="quote-waterline" aria-hidden="true"><WaterFlow idPrefix="quote-water" /><FooterTap /></div>
  </main>;
}
