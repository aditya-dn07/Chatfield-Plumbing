import type { ContentImage, ContentLink } from "./types";

export type InnerPageKind = "services" | "residential" | "commercial" | "bathrooms" | "maintenance" | "new-builds" | "gas" | "gallery" | "about" | "contact";

export interface PageTopic {
  id: string;
  heading: string;
  paragraphs: string[];
  items?: string[];
  link?: ContentLink;
}

export interface InnerPageContent {
  slug: string;
  kind: InnerPageKind;
  label: string;
  eyebrow: string;
  heading: string;
  introduction: string;
  seo: { title: string; description: string };
  sourceUrls: string[];
  service: boolean;
  image?: ContentImage & { caption: string };
  topics: PageTopic[];
  related: ContentLink[];
  cta: { heading: string; description: string; label: string };
}

const origin = "https://chatfieldplumbing.co.nz";
const pipework: InnerPageContent["image"] = {
  src: "/images/installation-pipework.webp", width: 1349, height: 450,
  alt: "A tradesperson working on exposed pipework beside a concrete wall", position: "55% 50%",
  sourceUrl: `${origin}/wp-content/uploads/2022/04/HP_Slider02-1.jpg`,
  provenance: "existing-service-image", caption: "Illustrative installation imagery from our existing website.",
};
const repair: InnerPageContent["image"] = {
  src: "/images/repair-detail.webp", width: 1349, height: 450,
  alt: "A wrench being used on a chrome waste-pipe connection beneath a basin", position: "52% 50%",
  sourceUrl: `${origin}/wp-content/uploads/2022/04/HP_Slider01.jpg`,
  provenance: "existing-service-image", caption: "Illustrative repair imagery from our existing website.",
};
const basin: InnerPageContent["image"] = {
  src: "/images/chrome-fixture.webp", width: 384, height: 466,
  alt: "A polished chrome mixer tap beside a white ceramic basin",
  sourceUrl: `${origin}/wp-content/uploads/2022/03/img-02.jpeg`,
  provenance: "existing-service-image", caption: "Fixture detail from our existing service imagery; not a project photograph.",
};
const fittings: InnerPageContent["image"] = {
  src: "/images/plumbing-fittings.webp", width: 1349, height: 450,
  alt: "Hands adjusting a connection on a polished plumbing fitting", position: "62% 50%",
  sourceUrl: `${origin}/wp-content/uploads/2022/04/HP_Slider02.jpg`,
  provenance: "existing-service-image", caption: "Installation detail from our existing website; not a team portrait.",
};

// Website-sourced capabilities, restructured for local review. Editorial approval
// notes remain in the migration document, never promoted to business claims.
export const innerPages: InnerPageContent[] = [
  {
    slug: "services", kind: "services", label: "Services", eyebrow: "Plumbing · drainage · gasfitting",
    heading: "Good plumbing.\nEvery part connected.",
    introduction: "From the fittings in your home to the pipework beneath a new build, Chatfield works on residential and light-commercial plumbing across the Wellington region.",
    seo: { title: "Plumbing & Gas Services | Chatfield Wellington", description: "Explore Chatfield’s Wellington plumbing, drainage, gasfitting, hot-water and spouting services, with repairs, renovations and new-build installations." },
    sourceUrls: [`${origin}/services/`, `${origin}/`], service: false,
    topics: [
      { id: "plumbing", heading: "The fittings you rely on.", paragraphs: ["Plumbing for the everyday workings of a property: taps, showers, toilets and basins, kitchen fittings and appliance connections. We work on installations, alterations and repairs for homes and light-commercial premises."], items: ["Fixture repairs and replacements", "Water-main leaks and pipework", "Dishwashers, washing machines, fridge-water connections and waste disposals"], link: { label: "Residential plumbing in detail", href: "/residential-plumbing/" } },
      { id: "drainage", heading: "A clear path for water.", paragraphs: ["Drainage work for new builds and renovations, including design and installation, stormwater systems, sewer repairs and alterations. Existing drainage improvements and blocked fixtures can also be discussed with the team."], items: ["Drainlaying for builds and renovations", "Stormwater and surface-water drainage", "Sewer repairs, alterations and drainage improvements"], link: { label: "Plumbing and drainage for new builds", href: "/new-builds/" } },
      { id: "hot-water", heading: "Hot water, considered.", paragraphs: ["Hot-water cylinder installations, replacements, upgrades and repairs, including enquiries about leaking cylinders. Gas hot-water installation and repair includes Rinnai Infinity continuous-flow systems."], items: ["Cylinder installation and replacement", "Upgrades and repair enquiries", "Gas hot water and continuous-flow systems"], link: { label: "Gasfitting and gas hot water", href: "/gasfitting/" } },
      { id: "spouting", heading: "From roofline to drain.", paragraphs: ["Spouting and downpipes help carry rainwater away from a property. Chatfield works on spouting installation, downpipes and stormwater systems. Tell us about roof leaks or water entering the property so we can discuss the work involved."], link: { label: "Discuss repairs and maintenance", href: "/plumbing-maintenance/" } },
    ],
    related: [], cta: { heading: "Tell us what you’re working on.", description: "A repair, renovation or new installation? Start with a conversation about your property.", label: "Discuss your requirements" },
  },
  {
    slug: "residential-plumbing", kind: "residential", label: "Residential plumbing", eyebrow: "For the place you call home",
    heading: "Plumbing for\neveryday living.",
    introduction: "Repairs, fittings and installations for Wellington-region homes. From a dripping tap to a kitchen alteration, we work on the systems you use every day.",
    seo: { title: "Residential Plumbing | Chatfield Wellington", description: "Household plumbing across Wellington: taps, showers, appliance connections, water mains, drainage, kitchens, bathrooms and hot-water systems." },
    sourceUrls: [`${origin}/residential-plumbing/`, `${origin}/`], service: true, image: basin,
    topics: [
      { id: "fixtures", heading: "Fixtures, fittings and repairs", paragraphs: ["Tap and fixture repairs, replacements and upgrades, shower repairs or replacements, and help with blocked sinks, toilets, basins and showers."], items: ["Taps, showers, toilets and basins", "Leaking pipework and water-main repair or replacement", "Blocked fixtures and household drainage"], link: { label: "Looking for maintenance?", href: "/plumbing-maintenance/" } },
      { id: "kitchens", heading: "A kitchen that works for you", paragraphs: ["Plumbing for kitchen alterations and upgrades, including dishwasher, washing-machine and fridge-water installations. We also repair and replace waste-disposal units."], items: ["Appliance water and waste connections", "Kitchen taps, sinks and fittings", "Waste-disposal repairs and replacements"] },
      { id: "bathrooms", heading: "Bathrooms, from small changes up", paragraphs: ["A replacement fixture, a partial upgrade or plumbing for a bathroom renovation. Discuss the fittings involved and how the plumbing work connects with the rest of your renovation."], link: { label: "Explore bathroom renovations", href: "/bathroom-renovations/" } },
      { id: "water-systems", heading: "Hot water and drainage", paragraphs: ["Hot-water cylinder installation, replacement, upgrades and repair enquiries, alongside gas hot water including Rinnai Infinity. Drainage for renovations includes stormwater, sewer repairs and alterations."], link: { label: "Explore hot-water services", href: "/services/#hot-water" } },
      { id: "outside", heading: "Looking after the outside, too", paragraphs: ["Spouting, downpipes and stormwater work are part of the property’s wider water system. Tell us about roof leaks and drainage concerns when you enquire so the scope can be discussed."], link: { label: "Spouting and stormwater", href: "/services/#spouting" } },
    ],
    related: [{ label: "Gasfitting", href: "/gasfitting/" }, { label: "New-build plumbing", href: "/new-builds/" }],
    cta: { heading: "Let’s talk about your home.", description: "Tell us about the repair, fittings or changes you have in mind.", label: "Request a residential quote" },
  },
  {
    slug: "commercial", kind: "commercial", label: "Commercial plumbing", eyebrow: "For Wellington’s working spaces",
    heading: "Practical plumbing.\nFor your premises.",
    introduction: "Plumbing, drainage and gasfitting for light-commercial properties across the Wellington region, from installations and renovations to ongoing maintenance.",
    seo: { title: "Light Commercial Plumbing | Chatfield Wellington", description: "Discuss light-commercial plumbing in Wellington, including installations, renovations, drainage, gasfitting, maintenance, spouting and downpipes." },
    sourceUrls: [`${origin}/commercial/`, `${origin}/`], service: true, image: pipework,
    topics: [
      { id: "installations", heading: "Installations and alterations", paragraphs: ["Plumbing for new and altered premises, including fixtures, water connections and drainage. Tell us about your property and the proposed work so we can discuss its suitability and scope."], link: { label: "New-build installations", href: "/new-builds/" } },
      { id: "drainage", heading: "Water, waste and drainage", paragraphs: ["Drainage design and installation for builds and renovations, stormwater systems, sewer repairs and alterations, and improvements to existing drainage."], link: { label: "Drainage service details", href: "/services/#drainage" } },
      { id: "maintenance", heading: "Repairs and ongoing upkeep", paragraphs: ["Maintenance for the plumbing systems and fittings your premises rely on. Enquiries can include leaks, fixture replacements, blocked drainage, spouting and downpipes."], link: { label: "Repairs and maintenance", href: "/plumbing-maintenance/" } },
      { id: "gas", heading: "Gas and hot-water systems", paragraphs: ["Gas connections, appliances and hot-water work can be discussed alongside the wider plumbing requirements for your premises. Explore the gasfitting service to find out more."], link: { label: "Gasfitting services", href: "/gasfitting/" } },
    ],
    related: [{ label: "All services", href: "/services/" }, { label: "Bathroom renovations", href: "/bathroom-renovations/" }],
    cta: { heading: "Start with your premises.", description: "Share the location, type of property and the work you need, and we can discuss the requirements.", label: "Discuss commercial work" },
  },
  {
    slug: "bathroom-renovations", kind: "bathrooms", label: "Bathroom renovations", eyebrow: "A space shaped around you",
    heading: "A fresh start\nfor your bathroom.",
    introduction: "Full or partial bathroom plumbing renovations, fixture upgrades and alterations for homes across the Wellington region.",
    seo: { title: "Bathroom Renovations | Chatfield Wellington", description: "Discuss full or partial bathroom plumbing renovations, fixture upgrades and coordination with other trades through Chatfield in Wellington." },
    sourceUrls: [`${origin}/bathroom-renovations/`, `${origin}/residential-plumbing/`], service: true, image: basin,
    topics: [
      { id: "renovation", heading: "A full renovation or a focused change", paragraphs: ["You may be changing the whole bathroom or updating selected fittings. Chatfield works on full and partial renovation plumbing, alterations and upgrades."], items: ["Showers, baths and bathroom taps", "Toilets, vanities and basins", "Fixture replacement and plumbing alterations"] },
      { id: "coordination", heading: "Bring the work together", paragraphs: ["Bathroom renovations can involve a tiler, electrician and other trades as well as plumbing. Discuss the coordination needed for your project and agree who is responsible for arranging and contracting each part of the work."], link: { label: "Plumbing for a new build", href: "/new-builds/" } },
      { id: "planning", heading: "Think about the way you use the space", paragraphs: ["Consider the layout, fittings, hot-water requirements and how the bathroom needs to function day to day. A useful enquiry includes the changes you have in mind, any available plans and the fixtures you are considering."], link: { label: "Hot water and gasfitting", href: "/gasfitting/" } },
    ],
    related: [{ label: "Plumbing repairs and maintenance", href: "/plumbing-maintenance/" }, { label: "Residential plumbing", href: "/residential-plumbing/" }],
    cta: { heading: "Your bathroom, thoughtfully planned.", description: "Tell us what you would like to change and we can discuss the plumbing involved.", label: "Discuss a bathroom renovation" },
  },
  {
    slug: "plumbing-maintenance", kind: "maintenance", label: "Repairs & maintenance", eyebrow: "Keep the everyday working",
    heading: "Small leaks.\nImportant repairs.",
    introduction: "Plumbing repairs and ongoing maintenance for Wellington-region homes and light-commercial properties. Call the office to discuss the problem and availability.",
    seo: { title: "Plumbing Repairs & Maintenance | Chatfield Wellington", description: "Enquire about leaking taps, burst pipes, blocked drains, fixture replacements, cylinder leaks and planned plumbing maintenance in Wellington." },
    sourceUrls: [`${origin}/plumbing-maintenance/`, `${origin}/`], service: true, image: repair,
    topics: [
      { id: "leaks", heading: "Leaks and pipework", paragraphs: ["Leaking taps, burst pipes and water-main leaks can all be raised with Chatfield. Repairs and replacements depend on the plumbing issue and the condition of the existing installation."], items: ["Tap and fixture leaks", "Burst pipes and leaking pipework", "Water-main repair and replacement"] },
      { id: "blockages", heading: "Fixtures and blocked drainage", paragraphs: ["Enquiries include blocked sinks, toilets, basins and showers, drainage problems and replacement fixtures. Let us know which fittings are affected and where the issue is occurring."], link: { label: "Drainage and sewer work", href: "/services/#drainage" } },
      { id: "cylinders", heading: "Hot-water problems", paragraphs: ["Discuss leaking cylinders, hot-water repairs and whether replacement or an upgrade is part of the work needed. Gas hot-water installation and repair is covered by the gasfitting service."], link: { label: "Gas hot-water services", href: "/gasfitting/" } },
      { id: "upkeep", heading: "Ongoing care for the property", paragraphs: ["Planned maintenance and repairs for domestic and light-commercial plumbing, including fittings, spouting and downpipes. Share the property’s requirements when you get in touch."], link: { label: "Light-commercial plumbing", href: "/commercial/" } },
    ],
    related: [{ label: "Residential plumbing", href: "/residential-plumbing/" }, { label: "All services", href: "/services/" }],
    cta: { heading: "Tell us what needs attention.", description: "Describe the issue and your property location. Contact the office to discuss availability.", label: "Request maintenance" },
  },
  {
    slug: "new-builds", kind: "new-builds", label: "New builds", eyebrow: "From the ground up",
    heading: "New-build plumbing.\nFrom the ground up.",
    introduction: "Plumbing and drainage installations for new homes and light-commercial builds, working with owners, builders and architects across the Wellington region.",
    seo: { title: "New Build Plumbing | Chatfield Wellington", description: "New-build plumbing and drainage in Wellington, including bathroom fixtures, gas connections and coordination with owners, builders and architects." },
    sourceUrls: [`${origin}/new-builds/`, `${origin}/`], service: true, image: pipework,
    topics: [
      { id: "installations", heading: "From pipework to the final fittings", paragraphs: ["New-build plumbing includes the water and waste connections behind the rooms you use, along with bathroom, shower, toilet, vanity and bath installations."], link: { label: "Bathroom plumbing", href: "/bathroom-renovations/" } },
      { id: "drainage", heading: "Plan the systems together", paragraphs: ["Drainage design and installation, stormwater systems and gas connections can form part of the build’s wider plumbing requirements. Discuss the scope alongside the plans and proposed fixtures."], link: { label: "Gas connections and hot water", href: "/gasfitting/" } },
      { id: "coordination", heading: "Work with the people behind the plans", paragraphs: ["We coordinate plumbing with builders, architects and owners. Share the site, available plans and the plumbing work required so the project can be discussed in context."], items: ["Site location and property type", "Available drawings and proposed fittings", "Drainage, gas and hot-water requirements"] },
    ],
    related: [{ label: "Drainage services", href: "/services/#drainage" }, { label: "Plumbing maintenance", href: "/plumbing-maintenance/" }],
    cta: { heading: "Let’s start with the plans.", description: "Tell us about your site, your build and the plumbing you need.", label: "Discuss a new build" },
  },
  {
    slug: "gasfitting", kind: "gas", label: "Gasfitting", eyebrow: "Connections that matter",
    heading: "Gasfitting.\nHot water. Home.",
    introduction: "Gas connections, appliances and gas hot-water installation and repair for homes and light-commercial properties in the Wellington region.",
    seo: { title: "Gasfitting & Gas Hot Water | Chatfield Wellington", description: "Chatfield gasfitting in Wellington: gas connections, cooktops, heaters and gas hot-water installation and repair, including Rinnai Infinity systems." },
    sourceUrls: [`${origin}/gasfitting/`, `${origin}/`], service: true,
    topics: [
      { id: "hot-water", heading: "Hot water that fits the property", paragraphs: ["Gas hot-water installation and repair includes Rinnai Infinity continuous-flow systems. Discuss system selection, the supply connection, installation and testing as part of the work required for your property."], link: { label: "Cylinder and other hot-water services", href: "/services/#hot-water" } },
      { id: "appliances", heading: "Cooktops, heaters and connections", paragraphs: ["Gasfitting services include gas connections, cooktops and heaters, alongside gas-system fault and leak enquiries. Contact the office to discuss the specific appliance, system and work involved."], link: { label: "Discuss gasfitting requirements", href: "/contact-us/#quote" } },
      { id: "projects", heading: "Part of the bigger picture", paragraphs: ["Gasfitting may sit alongside a bathroom renovation, a new build or other plumbing alterations. Share those wider plans so the connections and hot-water requirements can be considered together."], link: { label: "New-build plumbing", href: "/new-builds/" } },
    ],
    related: [{ label: "Bathroom renovations", href: "/bathroom-renovations/" }, { label: "Repairs and maintenance", href: "/plumbing-maintenance/" }],
    cta: { heading: "Let’s talk about your system.", description: "Tell us about the property, appliance or hot-water work you have in mind.", label: "Discuss gasfitting" },
  },
  {
    slug: "gallery", kind: "gallery", label: "Gallery", eyebrow: "Chatfield Plumbing & Gas",
    heading: "Our work,\nin view.",
    introduction: "Plumbing, drainage and gasfitting across the Wellington region.",
    seo: { title: "Work Gallery | Chatfield Plumbing & Gas", description: "Chatfield’s work gallery. No project photographs are currently published here; contact the team to discuss your plumbing, drainage or gasfitting requirements." },
    sourceUrls: [`${origin}/gallery/`], service: false, topics: [],
    related: [{ label: "Explore our services", href: "/services/" }],
    cta: { heading: "Have a project in mind?", description: "Tell us what you are planning and we can discuss the work involved.", label: "Talk to Chatfield" },
  },
  {
    slug: "about", kind: "about", label: "About", eyebrow: "Local people. A hands-on approach.",
    heading: "Wellington based.\nOwner led.",
    introduction: "Started by Richard Chatfield in 2016, Chatfield Plumbing & Gas works on residential and light-commercial plumbing, drainage and gasfitting throughout the Wellington region.",
    seo: { title: "About Chatfield Plumbing & Gas | Wellington", description: "Meet the owner-led Wellington plumbing business started by Richard Chatfield in 2016, working on repairs, renovations, hot water and new builds." },
    sourceUrls: [`${origin}/about/`, `${origin}/`], service: false, image: fittings,
    topics: [
      { id: "story", heading: "A business built around the work", paragraphs: ["Richard started Chatfield Plumbing & Gas in 2016. Chatfield is an owner-led business, with Richard involved in the work and the projects the team takes on.", "The scope spans new builds, renovations and the maintenance that keeps a property running. Homes and light-commercial properties are part of the business’s Wellington-region work."] },
      { id: "capabilities", heading: "From the small repair to a fresh start", paragraphs: ["Plumbing, drainage and gasfitting connect much of the work Chatfield does: household fixtures, appliance connections, hot water, bathroom plumbing, new-build installations and ongoing repairs."], link: { label: "Explore the full service scope", href: "/services/" } },
      { id: "local", heading: "Let’s talk about your property", paragraphs: ["Every enquiry starts with the work you need. Tell us where the property is, the systems or fittings involved, and any plans you have in mind."], link: { label: "Contact Chatfield", href: "/contact-us/" } },
    ],
    related: [{ label: "Residential plumbing", href: "/residential-plumbing/" }, { label: "Light-commercial plumbing", href: "/commercial/" }],
    cta: { heading: "A conversation is a good place to start.", description: "Get in touch about plumbing, drainage or gasfitting in the Wellington region.", label: "Contact Chatfield" },
  },
  {
    slug: "contact-us", kind: "contact", label: "Contact", eyebrow: "Let’s get started",
    heading: "Contact Chatfield.\nTalk about your project.",
    introduction: "A repair, renovation or a new build? Get in touch to discuss your plumbing, drainage or gasfitting requirements in the Wellington region.",
    seo: { title: "Contact Chatfield Plumbing & Gas | Request a Quote", description: "Contact Chatfield’s Wellington office on 04 979 6576 or email richard@cpg.kiwi to discuss plumbing, drainage, gasfitting or a quote." },
    sourceUrls: [`${origin}/contact-us/`], service: false,
    topics: [{ id: "privacy", heading: "Privacy and this enquiry form.", paragraphs: ["This local preview checks form entries on your device only. It does not send or store an enquiry. Phone and email links open your chosen apps.", "The privacy information for online enquiry delivery will be reviewed before that service is enabled. For now, please call or email to discuss your project and share only the information needed for your enquiry."] }],
    related: [],
    cta: { heading: "Tell us about the work.", description: "Share your property location, the service you need and a little about the project.", label: "Request a quote" },
  },
];

// Exact allowlist: reserved, unknown and nested paths never become content pages.
export function getInnerPage(slug: string): InnerPageContent | undefined {
  return innerPages.find((page) => page.slug === slug);
}
