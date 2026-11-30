import type { ContentLink } from "./types";

export interface MenuLink extends ContentLink { enquiry?: boolean }
export interface MenuGroup { heading: string; links: MenuLink[] }
export interface NavigationMenu extends ContentLink { groups: MenuGroup[] }

export const footerExploreLinks: ContentLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact-us/" },
];

// User-approved labels resolve to the full DOCX page inventory. Shared subjects
// reuse one relevant page; no enquiry fallback substitutes for supplied content.
export const navigationMenus: NavigationMenu[] = [
  {
    label: "Plumbing", href: "/residential-plumbing/", groups: [
      { heading: "Plumbing and repairs", links: [
        { label: "Drainlaying and Drainage", href: "/drainlaying-drainage/" },
        { label: "Leaks, Pipes and Water Mains", href: "/leaks-pipes-water-mains/" },
        { label: "Dux Quest Pipe Replacement", href: "/dux-quest-pipe-replacement/" },
        { label: "Tap and Sink Repairs", href: "/tap-sink-repairs/" },
        { label: "Shower and Bath Repairs", href: "/shower-bath-repairs/" },
        { label: "Toilet Repairs", href: "/toilet-repairs/" },
      ] },
      { heading: "Installations and projects", links: [
        { label: "Bathroom Renovations", href: "/bathroom-renovations/" },
        { label: "Kitchen Renovation Plumbing", href: "/kitchen-renovation-plumbing/" },
        { label: "Water Quality and Filters", href: "/water-quality-filters/" },
        { label: "Water Filter Installation", href: "/water-filter-installation/" },
        { label: "Water Filter Servicing and Repairs", href: "/water-filter-servicing-repairs/" },
        { label: "New Build Plumbing", href: "/new-builds/" },
        { label: "Light Commercial Plumbing", href: "/commercial/" },
      ] },
    ],
  },
  {
    label: "Hot Water", href: "/hot-water/", groups: [
      { heading: "Hot water systems", links: [
        { label: "Heat Pump Hot Water", href: "/heat-pump-hot-water/" },
        { label: "Continuous Flow Hot Water", href: "/continuous-flow-hot-water/" },
        { label: "Electric Hot Water Cylinders", href: "/electric-hot-water-cylinders/" },
        { label: "Gas Storage Water Heaters", href: "/gas-storage-water-heaters/" },
      ] },
      { heading: "Repairs and replacements", links: [
        { label: "Hot Water Repairs and Replacements", href: "/hot-water-repairs-replacements/" },
      ] },
    ],
  },
  {
    label: "Gas", href: "/gasfitting/", groups: [
      { heading: "Gasfitting", links: [
        { label: "Residential and Light Commercial Gasfitting", href: "/gasfitting/" },
        { label: "Gas Appliance Installation", href: "/gas-appliance-installation/" },
        { label: "LPG and Gas Bottle Installation", href: "/lpg-gas-bottle-installation/" },
        { label: "Gas Safety and Certification", href: "/gas-safety-certification/" },
        { label: "Gas and General Plumbing", href: "/residential-plumbing/" },
      ] },
      { heading: "Gas cooking", links: [
        { label: "Gas Cooking Appliances", href: "/gas-cooking-appliances/" },
      ] },
      { heading: "Gas heating", links: [
        { label: "Gas Fireplaces", href: "/gas-fireplaces/" },
        { label: "Gas Space Heaters", href: "/gas-space-heaters/" },
      ] },
      { heading: "Gas hot water", links: [
        { label: "Gas Continuous Flow Water Heaters", href: "/continuous-flow-hot-water/" },
        { label: "Gas Storage Water Heaters", href: "/gas-storage-water-heaters/" },
      ] },
    ],
  },
  {
    label: "Maintenance", href: "/plumbing-maintenance/", groups: [
      { heading: "Home repairs", links: [
        { label: "Home Plumbing Maintenance", href: "/home-plumbing-maintenance/" },
      ] },
      { heading: "Rental and commercial properties", links: [
        { label: "Plumbing for Landlords and Property Managers", href: "/plumbing-landlords-property-managers/" },
        { label: "Light Commercial Maintenance", href: "/light-commercial-maintenance/" },
      ] },
    ],
  },
  {
    label: "More", href: "/services/", groups: [
      { heading: "Explore Chatfield", links: [
        { label: "Service Areas", href: "/service-areas/" },
        { label: "Our Work", href: "/gallery/" },
        { label: "Light Commercial", href: "/commercial/" },
        { label: "New Builds", href: "/new-builds/" },
        { label: "Pricing and FAQs", href: "/pricing-faqs/" },
        { label: "All Services", href: "/services/" },
      ] },
    ],
  },
];
