export interface GeneralPageDesign {
  introduction: "editorial" | "cards" | "directory";
  splitHeadingSections?: string[];
  sectionsWithoutImage?: string[];
  enquiry: string;
}

// Explicit presentation plans for About, Contact and the four general More pages.
// Copy, service boundaries, metadata and image provenance remain in source data.
export const generalPageDesigns: Record<string, GeneralPageDesign> = {
  about: { introduction:"editorial", splitHeadingSections:["richard-oversees-and-signs-off-the-team-s-work"], sectionsWithoutImage:["richard-oversees-and-signs-off-the-team-s-work"], enquiry:"talk-to-us-about-your-property" },
  "contact-us": { introduction:"cards", sectionsWithoutImage:["talk-to-the-team"], enquiry:"booking-for-a-rental-or-a-building-project" },
  "service-areas": { introduction:"directory", sectionsWithoutImage:["wellington-city-lower-hutt-and-upper-hutt"], enquiry:"how-to-check-availability-for-your-property" },
  gallery: { introduction:"directory", enquiry:"discuss-the-work-you-have-planned" },
  "pricing-faqs": { introduction:"editorial", splitHeadingSections:["when-we-price-the-work-separately"], enquiry:"ask-for-a-price-or-book-a-repair-visit" },
  services: {
    introduction:"directory",
    sectionsWithoutImage:["plumbing-repairs-renovations-and-new-builds","hot-water-systems-repairs-and-replacements","gas-appliance-supply-and-certification-services","plumbing-maintenance-for-homes-rentals-and-small-workplaces"],
    enquiry:"tell-us-what-needs-fixing-or-installing",
  },
};
