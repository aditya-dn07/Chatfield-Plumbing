import { heroServices } from "@/lib/content/hero-services";
import type { Metadata } from "next";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import { documentHome } from "@/lib/content/document-pages";
import { FullDocumentHome } from "@/components/document/document-page";
const homepage = { seo: documentHome.seo, hero: { image: documentHome.image } };
import { business } from "@/lib/content/business";
export const metadata: Metadata = {
  title: homepage.seo.title,
  description: homepage.seo.description,
  alternates: { canonical: `${business.canonicalOrigin}/` },
  openGraph: { type: "website", locale: "en_NZ", url: `${business.canonicalOrigin}/`, siteName: business.name, ...homepage.seo, images: [{ url: `${business.canonicalOrigin}${homepage.hero.image.src}`, width: homepage.hero.image.width, height: homepage.hero.image.height, alt: homepage.hero.image.alt }] },
  twitter: { card: "summary_large_image", ...homepage.seo, images: [`${business.canonicalOrigin}${homepage.hero.image.src}`] },
};

export default function HomePage() {
  // Register the LCP request in the server pass, before header image discovery. Match the first collage panel's delivery size.
  const { props: heroImage } = getImageProps({ src: heroServices[0].image.src, alt: heroServices[0].image.alt, fill: true, quality: 90, sizes: "(max-width: 767px) 46vw, (max-width: 1023px) 42vw, (max-width: 1439px) 24vw, 320px" });
  preload(heroImage.src, { as: "image", imageSrcSet: heroImage.srcSet, imageSizes: heroImage.sizes, fetchPriority: "high" });
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": `${business.canonicalOrigin}/#organization`, name: business.legalName, url: `${business.canonicalOrigin}/`, logo: `${business.canonicalOrigin}${business.logo.src}`, telephone: business.phone.href.slice(4), email: business.email.label, areaServed: business.region },
    { "@type": "WebSite", "@id": `${business.canonicalOrigin}/#website`, url: `${business.canonicalOrigin}/`, name: business.name, inLanguage: "en-NZ", publisher: { "@id": `${business.canonicalOrigin}/#organization` } },
    { "@type": "WebPage", "@id": `${business.canonicalOrigin}/#webpage`, url: `${business.canonicalOrigin}/`, name: homepage.seo.title, description: homepage.seo.description, inLanguage: "en-NZ", isPartOf: { "@id": `${business.canonicalOrigin}/#website` } },
  ] };
  return <main id="main-content" tabIndex={-1} className="home-page document-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\u003c") }} />
    <FullDocumentHome />
  </main>;
}
