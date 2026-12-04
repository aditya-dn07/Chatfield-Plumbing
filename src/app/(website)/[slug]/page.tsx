import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FullDocumentInnerPage } from "@/components/document/document-page";
import { HotWaterDocumentPage } from "@/components/document/hot-water-page";
import { GasDocumentPage } from "@/components/document/gas-page";
import presentationStyles from "@/components/document/inner-presentation.module.css";
import { ServiceDocumentPage } from "@/components/document/service-page";
import { isServicePage } from "@/lib/content/service-page-design";
import { business } from "@/lib/content/business";
import { getDocumentPage, documentPages, documentBreadcrumbs } from "@/lib/content/document-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return documentPages.filter(page => page.slug).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getDocumentPage((await params).slug);
  if (!page) notFound();
  const url = `${business.canonicalOrigin}/${page.slug}/`;
  const logo = { url: `${business.canonicalOrigin}${business.logo.src}`, width: business.logo.width, height: business.logo.height, alt: business.name };
  return {
    ...page.seo, alternates: { canonical: url },
    openGraph: { ...page.seo, type: "website", locale: "en_NZ", url, siteName: business.name, images: [logo] },
    twitter: { ...page.seo, card: "summary", images: [logo.url] },
    // No page may override the local-stage noindex policy by accident.
    robots: { index: false, follow: false },
  };
}

export default async function ContentPage({ params }: Props) {
  const page = getDocumentPage((await params).slug);
  if (!page) notFound();
  const url = `${business.canonicalOrigin}/${page.slug}/`;
  const breadcrumbs = documentBreadcrumbs(page);
  const graph = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.seo.title, description: page.seo.description, inLanguage: "en-NZ", isPartOf: { "@id": `${business.canonicalOrigin}/#website` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: breadcrumbs.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, item: `${business.canonicalOrigin}${item.href}` })) },
    ],
  };
  return <main id="main-content" tabIndex={-1} className={`inner-page inner-page--${page.group} ${presentationStyles.surface}`} data-inner-presentation="cards" data-page-category={page.group}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\u003c") }} />
    {page.group === "hot-water" ? <HotWaterDocumentPage page={page} /> : page.group === "gas" ? <GasDocumentPage page={page} /> : isServicePage(page) ? <ServiceDocumentPage page={page} /> : <FullDocumentInnerPage page={page} />}
  </main>;
}
