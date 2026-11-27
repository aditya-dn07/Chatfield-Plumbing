import type { HomeContent } from "./types";

export const homepage: HomeContent = {
  seo: {
    title: "Plumbing, Drainage & Gasfitting Wellington | Chatfield",
    description: "Plumbing, drainage and gasfitting for homes and light commercial properties across Wellington. Talk to Chatfield about repairs, renovations or a new build.",
  },
  hero: {
    identifier: "Wellington · Established 2016",
    heading: "Plumbing, Drainage\nand Gasfitting\nin Wellington.",
    description: "Richard and the team offer plumbing, drainlaying and gasfitting for residential and light commercial properties across the Wellington region.",
    primary: { label: "Get a quote", href: "#quote" },
    secondary: { label: "Our services", href: "#services" },
    image: {
      src: "/images/hero-fixture-concept.webp", width: 1254, height: 1254,
      alt: "Illustrative chrome mixer tap with flowing water beside a sunlit kitchen window",
      position: "50% 0%", sourceUrl: "local-generated:homepage-fixture-concept",
      credit: "AI-generated illustrative fixture scene", provenance: "conceptual-service-image",
    },
  },
  services: {
    eyebrow: "Our services",
    heading: "Complete plumbing\nand gasfitting solutions.",
    introduction: "From new builds and renovations to repairs and ongoing maintenance, we look after plumbing and gasfitting for homes and light commercial properties.",
    items: [
      { label: "Plumbing", href: "/residential-plumbing/", icon: "water", description: "Fixtures, fittings and everyday plumbing" },
      { label: "Drainage", href: "/services/#drainage", icon: "drain", description: "Drainlaying, stormwater and sewer repairs" },
      { label: "Gasfitting", href: "/gasfitting/", icon: "flame", description: "Gas connections, appliances and hot water" },
      { label: "Hot water", href: "/services/#hot-water", icon: "hot-water", description: "Cylinders and continuous-flow systems" },
      { label: "Maintenance", href: "/plumbing-maintenance/", icon: "tools", description: "Repairs and ongoing plumbing maintenance" },
      { label: "Bathroom renovations", href: "/bathroom-renovations/", icon: "bath", description: "Bathroom renovations and fixture upgrades" },
    ],
    additional: [{ label: "New builds", href: "/new-builds/" }, { label: "Residential plumbing", href: "/residential-plumbing/" }, { label: "Light commercial", href: "/commercial/" }],
  },
  about: {
    eyebrow: "About Chatfield",
    heading: "An owner-led Wellington\nplumbing business.",
    paragraphs: ["Started by Richard Chatfield in 2016, Chatfield Plumbing and Gas provides plumbing, drainage and gasfitting throughout the Wellington region.", "Our tight-knit team takes a hands-on approach, with the owner involved on every job. We work with homeowners and light commercial customers on new builds, renovations and ongoing maintenance."],
    image: {
      src: "/images/plumbing-fittings.webp", width: 1349, height: 450,
      alt: "Hands adjusting a connection on a polished plumbing fitting", position: "62% 50%",
      sourceUrl: "https://chatfieldplumbing.co.nz/wp-content/uploads/2022/04/HP_Slider02.jpg", provenance: "existing-service-image",
    },
    cta: { label: "More about Chatfield", href: "/about/" },
    differentiators: [
      { title: "Owner-led", description: "Richard Chatfield, hands-on", icon: "owner" },
      { title: "Wellington based", description: "Working across the region", icon: "location" },
      { title: "Established 2016", description: "A local plumbing business", icon: "calendar" },
      { title: "Homes & businesses", description: "Residential & light commercial", icon: "home" },
    ],
  },
  detail: {
    eyebrow: "A closer look", heading: "Plumbing, in the details.",
    introduction: "Service illustrations, not completed Chatfield projects.",
    items: [
      { title: "Bathroom plumbing", description: "Full renovations, partial upgrades and the fixtures you use every day.", link: { label: "Bathroom renovations", href: "/bathroom-renovations/" }, image: { src: "/images/chrome-fixture.webp", width: 384, height: 466, alt: "Illustrative chrome mixer and white bathroom basin", sourceUrl: "https://chatfieldplumbing.co.nz/wp-content/uploads/2022/03/img-02.jpeg", provenance: "existing-service-image" } },
      { title: "New-build installations", description: "Plumbing, drainage, stormwater, gas and hot-water requirements for a fresh start.", link: { label: "New-build plumbing", href: "/new-builds/" }, image: { src: "/images/installation-pipework.webp", width: 1349, height: 450, alt: "Illustrative installation photograph showing a tradesperson working on pipework", position: "65% 50%", sourceUrl: "https://chatfieldplumbing.co.nz/wp-content/uploads/2022/04/HP_Slider02-1.jpg", provenance: "existing-service-image" } },
      { title: "Kitchen & everyday plumbing", description: "Taps, appliance connections, waste disposals, water mains and everyday repairs.", link: { label: "Residential plumbing", href: "/residential-plumbing/" }, image: { src: "/images/hero-faucet.webp", width: 1800, height: 1200, alt: "Illustrative chrome kitchen tap flowing into a stainless-steel sink", position: "50% 60%", sourceUrl: "https://www.pexels.com/photo/modern-chrome-kitchen-faucet-with-running-water-34295401/", credit: "Zulfugar Karimov / Pexels", creditUrl: "https://www.pexels.com/photo/modern-chrome-kitchen-faucet-with-running-water-34295401/", licence: "Pexels Licence", licenceUrl: "https://www.pexels.com/license/", provenance: "licensed-service-image" } },
    ],
  },
  capabilities: {
    eyebrow: "Residential and light commercial",
    heading: "The right help for your property.",
    introduction: "Plumbing, gasfitting or drainlaying — talk to Richard about your home, renovation or new build.",
    items: [
      {
        id: "home-plumbing", title: "Plumbing",
        paragraphs: ["We provide plumbing throughout Lower Hutt for residential and light commercial properties. Whether you’re starting from scratch with a new build or expanding and renovating an existing space, our team can help with the installation and repair work your property needs."],
        services: ["Dishwasher installations", "Blocked sinks, toilets, basins and showers", "Water mains: leak repairs and replacement", "Shower repairs and replacement", "Waste disposal and insinkerator repairs or replacement", "Washing machine installations", "Fridge water connections"],
        link: { label: "Explore residential plumbing", href: "/residential-plumbing/" },
      },
      {
        id: "home-drainage", title: "Drainage",
        paragraphs: ["Drainage installations for new builds and renovations, in both residential and light commercial spaces. Richard can assess your property and plan a drainage system around its requirements, from the layout to the materials."],
        services: ["Stormwater systems", "Sewer repairs", "Alterations and improvements to existing drainage systems"],
        link: { label: "Explore drainage services", href: "/services/#drainage" },
      },
      {
        id: "home-gasfitting", title: "Gasfitting",
        paragraphs: ["Alongside plumbing and drainage, we help set up homes and light commercial spaces for gas. Talk to Richard about gas connections, hot-water heating, cooking and heating appliances, or gas-system faults and leaks."],
        services: ["Gas hot-water heating installation", "Gas cooktop installation", "Gas heaters", "Gas leak enquiries"],
        link: { label: "Explore gasfitting", href: "/gasfitting/" },
      },
      {
        id: "home-maintenance", title: "Repairs and maintenance",
        paragraphs: ["Sprung a leak or have a toilet that isn’t working? Get in touch about repairs to get your plumbing working again. We also offer ongoing maintenance to keep plumbing systems in good condition and help avoid more extensive repairs later."],
        services: [],
        link: { label: "Explore repairs and maintenance", href: "/plumbing-maintenance/" },
      },
      {
        id: "home-hot-water", title: "Hot water systems",
        paragraphs: ["We install hot-water systems in new builds and existing homes, from Rinnai Infinity continuous-flow systems to hot-water cylinder replacements and upgrades. We can help find a solution that suits your needs and take care of the installation from start to finish."],
        services: [],
        link: { label: "Explore hot-water systems", href: "/services/#hot-water" },
      },
    ],
  },
  work: { heading: "A closer look at our work.", introduction: "A selection of approved Chatfield project photographs.", cta: { label: "View the gallery", href: "/gallery/" }, entries: [] },
  areas: {
    eyebrow: "Wellington",
    heading: "Proudly serving\nWellington.",
    description: "Plumbing, drainage and gasfitting for homes and light commercial properties across the Wellington region.",
    cta: { label: "Let’s talk about your project", href: "#quote" },
    image: {
      src: "/images/wellington-harbour.webp", width: 3000, height: 1200,
      alt: "Wellington’s waterfront and harbour seen from the hillside above Oriental Bay", position: "42% 58%",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Wellington_Panorama_View.jpg",
      credit: "Ulrich Lange", creditUrl: "https://commons.wikimedia.org/wiki/File:Wellington_Panorama_View.jpg",
      licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", provenance: "licensed-location",
    },
  },
  quote: {
    eyebrow: "Get in touch", heading: "Request a quote.",
    introduction: "Get in touch with the details of your project to discuss a free quote for plumbing, drainage or gasfitting.",
    previewNotice: "Local design preview: this form checks your details on this device only. It does not send enquiries. Please call or email to get in touch.",
  },
};
