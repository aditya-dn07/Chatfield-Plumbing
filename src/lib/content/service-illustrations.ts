import type { ContentImage } from "./types";

// Generated service concepts for local review, never evidence of completed work.
export function serviceIllustration(name: string, alt: string): ContentImage & { caption: string } {
  return {
    src: `/images/services/${name}-concept.webp`,
    width: 1536,
    height: 1024,
    alt,
    sourceUrl: `references/generated-service-images/${name}-concept.png`,
    provenance: "conceptual-service-image",
    caption: "AI-generated service illustration; not a completed Chatfield project.",
  };
}
