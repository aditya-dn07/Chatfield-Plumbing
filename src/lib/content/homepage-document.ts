import { business } from "./business";
import { homepage } from "./homepage";
import type { ContentImage, ContentLink, HomeContent, ServiceSummary } from "./types";

// User-selected local copy source: references/homepage-content.docx.
// Source claims are preserved for local review; operational/media sign-off remains a launch gate.
interface DocumentHomepageContent {
  seo: { title: string; description: string };
  hero: HomeContent["hero"];
  specialists: { eyebrow: string; heading: string; description: string; points: string[]; cta: ContentLink; image: ContentImage };
  services: { eyebrow: string; heading: string; description: string; items: ServiceSummary[]; cta: ContentLink };
  problems: { eyebrow: string; heading: string; description: string; items: string[]; cta: ContentLink; image: ContentImage };
  process: { eyebrow: string; heading: string; steps: { title: string; description: string }[] };
  reasons: { eyebrow: string; heading: string; description: string; items: { title: string; description: string; icon: "plans" | "tools" | "water" | "building" }[]; cta: ContentLink };
  areas: { eyebrow: string; heading: string; paragraphs: string[]; places: string[]; image: ContentImage; cta: { label: string; href: string } };
  faq: { eyebrow: string; heading: string; items: { question: string; answer: string }[] };
  quote: HomeContent["quote"];
}

export const documentHomepage: DocumentHomepageContent = {
  seo: {
    title: "Plumbing, Gasfitting & Heating Wellington | Chatfield",
    description: "We provide plumbing, gasfitting and drainlaying in Wellington, from fixing leaks to installing new hot water systems.",
  },
  hero: {
    identifier: "Local Plumbers",
    heading: "Expert Plumbing,\nGasfitting & Heating\nSolutions in Wellington",
    description: "We provide plumbing, gasfitting and drainlaying in Wellington, from fixing leaks to installing new hot water systems.",
    primary: { label: "Get a Quote", href: "#quote" },
    secondary: { label: "Call 04 979 6576", href: business.phone.href },
    facts: [
      { label: "Locally owned and led by Richard Chatfield", icon: "owner" },
      { label: "Free quotes and estimates for planned work", icon: "plans" },
      { label: "One-year workmanship guarantee", icon: "calendar" },
    ],
    image: homepage.hero.image,
  },
  specialists: {
    eyebrow: "Local Specialists",
    heading: "Local Plumbing, Gasfitting and Drainlaying Since 2016",
    description: "We provide plumbing, gasfitting and drainlaying in Wellington for homes, rental properties and small businesses, with one local team to coordinate the work.",
    points: [
      "Locally owned and led by Richard Chatfield",
      "Work signed off by a certifying tradesperson",
      "One-year workmanship guarantee",
      "Free quotes for planned plumbing and gas fitting in Wellington",
    ],
    cta: { label: "Get a Quote", href: "#quote" },
    image: homepage.about.image,
  },
  services: {
    eyebrow: "Our Services",
    heading: "Plumbing & Gasfitting Services Across Wellington",
    description: "We offer the plumbing services Wellington homes need for repairs, upgrades and new builds.",
    items: [
      { label: "Plumbing and drainage", description: "We repair and install plumbing and drainage for homes and light commercial properties.", icon: "water", href: "/services/#plumbing" },
      { label: "Hot water systems", description: "We repair, replace and install hot water systems to suit your household.", icon: "hot-water", href: "/services/#hot-water" },
      { label: "Gasfitting", description: "Our gas plumber in Wellington helps homeowners and small businesses with gasfitting work.", icon: "flame", href: "/gasfitting/" },
      { label: "Property maintenance", description: "We help homeowners, landlords and property managers keep their properties in working order.", icon: "tools", href: "/plumbing-maintenance/" },
    ],
    cta: { label: "Get a Quote", href: "#quote" },
  },
  problems: {
    eyebrow: "Common Problems",
    heading: "When Leaks, Running Toilets and Slow Drains Need Attention",
    description: "A small fault can be easy to miss. If you notice one of these signs, tell us when it started and whether it keeps coming back.",
    items: [
      "A toilet that keeps running after flushing or a tap that drips when fully closed.",
      "A wet patch near the water meter or along the pipe route that returns in dry weather.",
      "Slow drainage at several fixtures, or gurgling that returns after a drain has been cleared.",
    ],
    cta: { label: "Get a Quote", href: "#quote" },
    image: { src: "/images/repair-detail.webp", width: 1349, height: 450, alt: "A wrench adjusting a chrome waste connection beneath a basin", position: "52% 50%", sourceUrl: "https://chatfieldplumbing.co.nz/wp-content/uploads/2022/04/HP_Slider01.jpg", provenance: "existing-service-image" },
  },
  process: {
    eyebrow: "Our Process",
    heading: "Our Plumbing Process from Enquiry to Completion",
    steps: [
      { title: "Tell us about the job", description: "Share your suburb and a short description of the fault or project." },
      { title: "Agree on what needs doing", description: "We check the issue, explain your options and confirm the scope with you." },
      { title: "Book a time for the work", description: "We arrange a time, carry out the work and let you know if anything changes." },
    ],
  },
  reasons: {
    eyebrow: "Why Choose Us",
    heading: "Why Choose Chatfield Plumbing in Wellington",
    description: "Whether you are fixing a fault or planning a renovation, we help you understand who will do the work and what the job involves.",
    items: [
      { title: "One team to plan the work.", description: "For projects involving plumbing, gasfitting and drainlaying, Wellington homeowners can speak to us about what the job needs and any specialist work we may need to arrange.", icon: "building" },
      { title: "Clear call-out charges.", description: "The standard minimum for repair visits covers the call-out and first hour. We quote larger jobs based on what the work involves.", icon: "plans" },
      { title: "Help sourcing the right fittings.", description: "If a fixture or appliance needs replacing, we can help source one that suits the existing setup and your plans for the property.", icon: "water" },
      { title: "Aftercare from the team.", description: "If you have a concern after the job, you can speak directly with us. On one project, we returned more than a year later to put an issue right.", icon: "tools" },
    ],
    cta: { label: "Get a Quote", href: "#quote" },
  },
  areas: {
    eyebrow: "Service Areas",
    heading: "Plumbing Services in Wellington, the Hutt Valley and Porirua",
    paragraphs: [
      "For plumbing services, Wellington City is one of four main areas we cover, alongside Lower Hutt, Upper Hutt and Porirua.",
      "If you need a gas plumber, Wellington City and the surrounding areas we serve are covered by the same team. Tell us your suburb and the job so we can check availability.",
    ],
    places: ["Wellington City", "Lower Hutt", "Upper Hutt", "Porirua"],
    image: homepage.areas.image,
    cta: { label: "Call 04 979 6576", href: business.phone.href },
  },
  faq: {
    eyebrow: "Common Questions",
    heading: "Booking, Hot Water and Workmanship FAQs",
    items: [
      { question: "Can I book plumbing and gas fitting in Wellington together?", answer: "Yes. Tell us about both jobs when you enquire. We can confirm whether they can be handled in one visit or need separate appointments." },
      { question: "Can you help me choose a replacement hot water system?", answer: "Yes. We can compare electric cylinders, heat pump hot water and gas options based on your household’s usage, available space and plans for the property." },
      { question: "Can a gas plumber in Wellington do a safety check for my rental?", answer: "Tell us the property address and whether the gas has been disconnected. We can arrange a safety check and explain what documentation applies." },
      { question: "Can you install fixtures or appliances I have already bought?", answer: "For plumbing and gas fitting, Wellington customers can ask about installing a tap, filter or gas appliance they already own. Share the make and model so we can check whether it suits the job." },
      { question: "What does the workmanship guarantee cover?", answer: "We provide a one-year guarantee on our workmanship. Parts and appliances carry their own separate warranties, which vary by product." },
    ],
  },
  quote: {
    eyebrow: "Get Started",
    heading: "Request a Quote for Plumbing, Gasfitting or Drainlaying",
    introduction: "Tell us what needs fixing or what you are planning, and include your suburb. A photo can help us understand where the leak is or what you want to replace.",
    previewNotice: homepage.quote.previewNotice,
  },
};
