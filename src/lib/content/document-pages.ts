import imported from "./document-pages.json";
import type { ContentImage, ContentLink } from "./types";

export interface DocumentBlock { kind: "h3" | "p" | "li" | "action"; text: string; sourceIndex: number }
export interface DocumentSection { id: string; eyebrow: string; heading: string; kind: "content" | "process" | "faq"; blocks: DocumentBlock[] }
export interface DocumentPage {
  number: number; slug: string; label: string; group: string; eyebrow: string; heading: string;
  introduction: string; facts: string[]; heroActions: string[]; sections: DocumentSection[];
  seo: { title: string; description: string }; image: ContentImage; sourceParagraphs: string[];
}
export const documentPages = imported.pages as DocumentPage[];
export const documentHome = documentPages[0];
export function getDocumentPage(slug: string) { return documentPages.find(page => page.slug === slug); }
export function documentBreadcrumbs(page: DocumentPage): ContentLink[] {
  return [{label:"Home",href:"/"}, ...(page.group !== "other" && page.group !== "home" && page.slug !== "services" ? [{label:"All Services",href:"/services/" as const}] : []), {label:page.label,href:`/${page.slug}/`}];
}
export function sectionItems(section: DocumentSection) {
  const result: { title: string; paragraphs: string[] }[] = [];
  for (const block of section.blocks) {
    if (block.kind === "h3") result.push({title:block.text,paragraphs:[]});
    else if (block.kind !== "action" && result.length) result[result.length-1].paragraphs.push(block.text);
  }
  return result;
}
