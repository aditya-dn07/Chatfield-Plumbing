import images from "./inner-section-images.json";
import type { ContentImage } from "./types";

type SectionImages = Record<string, Record<string, { image: ContentImage; subject: string; role: string }>>;
export function innerSectionImage(slug: string, section: string): ContentImage {
  const record = (images as SectionImages)[slug]?.[section];
  if (!record) throw new Error(`Missing inner section image: ${slug}/${section}`);
  return record.image;
}
