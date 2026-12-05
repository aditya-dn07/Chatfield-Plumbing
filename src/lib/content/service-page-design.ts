import { getDocumentPage, type DocumentPage } from "./document-pages";
import type { ContentImage } from "./types";

export type ServiceCategory = "plumbing" | "hot-water" | "gas" | "maintenance";
export type HeroLayout = "split" | "leading" | "broad";
export type FeatureLayout = "grid" | "rows" | "comparison" | "checklist";
export type ProcessLayout = "milestones" | "stages" | "rail";
export type FAQLayout = "aside" | "wide";
export interface ServiceDesign {
  hero: HeroLayout;
  features: FeatureLayout;
  checks: "columns" | "list";
  process: ProcessLayout;
  faq: FAQLayout;
  enquiry: "split" | "inset";
  images: string[];
  heroImage?: string;
  maintenanceDropdown?: boolean;
  moreDropdown?: boolean;
}

// Explicit page choices reflect the subject; source copy/metadata stays separate.
export const serviceDesigns: Record<string, ServiceDesign> = {
  "residential-plumbing": { hero:"split", features:"grid", checks:"columns", process:"milestones", faq:"aside", enquiry:"split", images:["tap-sink-repairs","leaks-pipes-water-mains"] },
  "drainlaying-drainage": { hero:"broad", features:"rows", checks:"list", process:"rail", faq:"wide", enquiry:"inset", images:["drain-inspection-access"] },
  "leaks-pipes-water-mains": { hero:"leading", features:"grid", checks:"list", process:"milestones", faq:"aside", enquiry:"split", images:["dux-quest-pipe-replacement"] },
  "dux-quest-pipe-replacement": { hero:"split", features:"rows", checks:"columns", process:"stages", faq:"wide", enquiry:"inset", images:["new-builds"] },
  "tap-sink-repairs": { hero:"leading", features:"grid", checks:"columns", process:"milestones", faq:"wide", enquiry:"split", images:["kitchen-renovation-plumbing"] },
  "shower-bath-repairs": { hero:"split", features:"rows", checks:"list", process:"stages", faq:"aside", enquiry:"inset", images:["bathroom-renovations"] },
  "toilet-repairs": { hero:"split", features:"checklist", checks:"columns", process:"milestones", faq:"wide", enquiry:"split", images:[] },
  "bathroom-renovations": { hero:"broad", features:"grid", checks:"list", process:"stages", faq:"aside", enquiry:"inset", images:["shower-bath-repairs","gallery"] },
  "kitchen-renovation-plumbing": { hero:"leading", features:"grid", checks:"columns", process:"rail", faq:"wide", enquiry:"split", images:["tap-sink-repairs"] },
  "water-quality-filters": { hero:"split", features:"comparison", checks:"columns", process:"stages", faq:"aside", enquiry:"inset", images:["water-filter-installation","water-filter-servicing-repairs"] },
  "water-filter-installation": { hero:"split", features:"rows", checks:"list", process:"milestones", faq:"wide", enquiry:"split", images:["water-quality-filters","water-filter-servicing-repairs"] },
  "water-filter-servicing-repairs": { hero:"leading", features:"checklist", checks:"columns", process:"rail", faq:"aside", enquiry:"inset", images:["water-quality-filters"] },
  "new-builds": { hero:"broad", features:"rows", checks:"list", process:"stages", faq:"wide", enquiry:"inset", images:["dux-quest-pipe-replacement"], moreDropdown:true },
  "commercial": { hero:"split", features:"grid", checks:"columns", process:"rail", faq:"aside", enquiry:"inset", images:["kitchen-renovation-plumbing"], moreDropdown:true },
  "hot-water": { hero:"broad", features:"comparison", checks:"columns", process:"stages", faq:"wide", enquiry:"split", images:["hot-water-cupboard-assessment"] },
  "heat-pump-hot-water": { hero:"leading", features:"comparison", checks:"list", process:"milestones", faq:"aside", enquiry:"inset", images:[] },
  "continuous-flow-hot-water": { hero:"split", features:"rows", checks:"columns", process:"stages", faq:"wide", enquiry:"split", images:["gasfitting"] },
  "electric-hot-water-cylinders": { hero:"leading", features:"comparison", checks:"list", process:"milestones", faq:"aside", enquiry:"inset", images:["hot-water-cupboard-assessment"] },
  "gas-storage-water-heaters": { hero:"split", features:"comparison", checks:"columns", process:"rail", faq:"wide", enquiry:"split", images:[] },
  "hot-water-repairs-replacements": { hero:"broad", features:"rows", checks:"list", process:"stages", faq:"aside", enquiry:"inset", images:["hot-water-cupboard-assessment"] },
  "gasfitting": { hero:"split", features:"rows", checks:"list", process:"rail", faq:"aside", enquiry:"inset", images:["gas-connection-detail"] },
  "gas-appliance-installation": { hero:"leading", features:"grid", checks:"columns", process:"stages", faq:"wide", enquiry:"split", images:["gas-cooktop-installation-planning"] },
  "lpg-gas-bottle-installation": { hero:"broad", features:"rows", checks:"list", process:"rail", faq:"aside", enquiry:"inset", images:["lpg-connection-detail"] },
  "gas-safety-certification": { hero:"split", features:"checklist", checks:"columns", process:"rail", faq:"wide", enquiry:"split", images:["gas-connection-detail"] },
  "gas-fireplaces": { hero:"broad", features:"grid", checks:"list", process:"stages", faq:"aside", enquiry:"inset", images:["fireplace-detail"] },
  "gas-space-heaters": { hero:"leading", features:"rows", checks:"columns", process:"rail", faq:"wide", enquiry:"split", images:[] },
  "gas-cooking-appliances": { hero:"split", features:"grid", checks:"list", process:"milestones", faq:"aside", enquiry:"inset", images:["gas-cooktop-installation-planning"] },
  "plumbing-maintenance": { hero:"split", features:"checklist", checks:"columns", process:"rail", faq:"wide", enquiry:"inset", images:["laundry-maintenance-check"], maintenanceDropdown:true },
  "home-plumbing-maintenance": { hero:"split", features:"grid", checks:"list", process:"milestones", faq:"aside", enquiry:"inset", images:["laundry-maintenance-check"], maintenanceDropdown:true },
  "plumbing-landlords-property-managers": { hero:"split", features:"checklist", checks:"columns", process:"stages", faq:"wide", enquiry:"inset", images:["home-common-problems"], heroImage:"laundry-maintenance-check", maintenanceDropdown:true },
  "light-commercial-maintenance": { hero:"leading", features:"rows", checks:"list", process:"rail", faq:"aside", enquiry:"inset", images:["plumbing-maintenance"], maintenanceDropdown:true },
};

const supportingImages: Record<string, {alt:string}> = {
  "drain-inspection-access": {alt:"Illustrative drain inspection camera beside an open external drain access chamber at a weatherboard home"},
  "hot-water-cupboard-assessment": {alt:"Illustrative electric hot-water cylinder in a utility cupboard with a floor plan and measuring tools nearby"},
  "gas-cooktop-installation-planning": {alt:"Illustrative unlit gas cooktop with an appliance booklet and tape measure for installation planning"},
  "laundry-maintenance-check": {alt:"Illustrative laundry mixer, utility sink and accessible drain trap with a maintenance checklist"},
  "gas-connection-detail": {alt:"Illustrative external gas pipe connection and isolation valve"},
  "lpg-connection-detail": {alt:"Illustrative LPG bottle regulator and supply connection beside a weatherboard home"},
  "fireplace-detail": {alt:"Illustrative gas fireplace with a site-planning notebook and measuring tools"},
  "home-common-problems": {alt:"Illustrative leaking basin waste trap with droplets and a damp cloth beneath it"},
};

export function serviceImage(subject: string): ContentImage {
  const page=getDocumentPage(subject);
  if(page) return page.image;
  const asset=supportingImages[subject];
  if(!asset) throw new Error(`Missing service image subject: ${subject}`);
  return {src:`/images/pages/${subject}.webp`,width:1536,height:1024,alt:asset.alt,sourceUrl:`references/full-page-images/${subject}.png`,provenance:"conceptual-service-image"};
}

export function isServicePage(page:DocumentPage):boolean {
  return Object.hasOwn(serviceDesigns,page.slug);
}
