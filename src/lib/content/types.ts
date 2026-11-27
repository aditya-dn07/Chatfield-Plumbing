export type InternalHref = "/" | `/${string}/` | `/${string}/#${string}` | `/#${string}` | `#${string}`;

export interface ContentLink {
  label: string;
  href: InternalHref;
}

export type ServiceIconName = "water" | "drain" | "flame" | "hot-water" | "tools" | "bath" | "building" | "plans" | "roof";

export interface ContentImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  position?: string;
  sourceUrl: string;
  credit?: string;
  creditUrl?: string;
  licence?: string;
  licenceUrl?: string;
  provenance: "conceptual-service-image" | "licensed-service-image" | "existing-service-image" | "licensed-location" | "verified-project";
}

export interface ServiceSummary extends ContentLink {
  icon: ServiceIconName;
  description: string;
}

export interface WorkEntry {
  id: string;
  caption: string;
  image: ContentImage;
  approved: boolean;
}

export interface HomeContent {
  seo: { title: string; description: string };
  hero: { identifier: string; heading: string; description: string; primary: { label: string; href: string }; secondary: { label: string; href: string }; image: ContentImage; facts?: { label: string; icon: "owner" | "calendar" | "location" | "plans" }[] };
  services: { eyebrow: string; heading: string; introduction: string; items: ServiceSummary[]; additional: ContentLink[] };
  about: { eyebrow: string; heading: string; paragraphs: string[]; image: ContentImage; cta: ContentLink; differentiators: { title: string; description: string; icon: "owner" | "location" | "home" | "calendar" }[] };
  detail: { eyebrow: string; heading: string; introduction: string; items: { title: string; description: string; link: ContentLink; image: ContentImage }[] };
  capabilities: { eyebrow: string; heading: string; introduction: string; items: { id: string; title: string; paragraphs: string[]; services: string[]; link: ContentLink }[] };
  work: { heading: string; introduction: string; cta: ContentLink; entries: WorkEntry[] };
  areas: { eyebrow: string; heading: string; description: string; cta: ContentLink; image: ContentImage };
  quote: { eyebrow: string; heading: string; introduction: string; previewNotice: string };
}
