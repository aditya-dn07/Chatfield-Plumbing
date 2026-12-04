export interface HotWaterDesign {
  hero: "catalogue" | "equipment" | "diagnostic";
  systems: "types" | "specifications" | "assessment";
  highlights: [number, number, number];
  symptoms: "signals" | "observations";
  decisions: "options" | "sequence";
  faq: "columns" | "stack";
  context: "brief" | "symptoms";
  heroImage?: string;
}

// Presentation decisions only. All highlights and panels use stored source text.
export const hotWaterDesigns: Record<string, HotWaterDesign> = {
  "hot-water": {hero:"catalogue",systems:"types",highlights:[0,2,4],symptoms:"signals",decisions:"options",faq:"columns",context:"brief",heroImage:"hot-water-cupboard-assessment"},
  "heat-pump-hot-water": {hero:"equipment",systems:"specifications",highlights:[0,1,2],symptoms:"observations",decisions:"sequence",faq:"stack",context:"brief"},
  "continuous-flow-hot-water": {hero:"equipment",systems:"assessment",highlights:[0,2,3],symptoms:"signals",decisions:"options",faq:"stack",context:"brief"},
  "electric-hot-water-cylinders": {hero:"catalogue",systems:"specifications",highlights:[0,2,3],symptoms:"observations",decisions:"options",faq:"columns",context:"brief"},
  "gas-storage-water-heaters": {hero:"equipment",systems:"types",highlights:[0,2,4],symptoms:"signals",decisions:"sequence",faq:"columns",context:"brief"},
  "hot-water-repairs-replacements": {hero:"diagnostic",systems:"assessment",highlights:[0,1,4],symptoms:"observations",decisions:"options",faq:"stack",context:"symptoms"},
};
