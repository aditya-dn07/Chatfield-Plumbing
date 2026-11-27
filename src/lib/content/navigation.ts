import type { ContentLink } from "./types";

export interface MenuLink extends ContentLink { enquiry?: boolean }
export interface MenuGroup { heading: string; links: MenuLink[] }
export interface NavigationMenu extends ContentLink { groups: MenuGroup[] }

export const footerExploreLinks: ContentLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact-us/" },
];

// Reference labels are user-approved navigation. Destinations use existing
// pages/sections; unrepresented subjects are explicitly enquiry links.
export const navigationMenus: NavigationMenu[] = [
  {
    label: "Plumbing", href: "/residential-plumbing/", groups: [
      { heading: "Plumbing and repairs", links: [
        { label: "Drainlaying and Drainage", href: "/services/#drainage" },
        { label: "Leaks, Pipes and Water Mains", href: "/plumbing-maintenance/#leaks" },
        { label: "Dux Quest Pipe Replacement", href: "/contact-us/#quote", enquiry: true },
        { label: "Tap and Sink Repairs", href: "/residential-plumbing/#fixtures" },
        { label: "Shower and Bath Repairs", href: "/residential-plumbing/#bathrooms" },
        { label: "Toilet Repairs", href: "/residential-plumbing/#fixtures" },
      ] },
      { heading: "Installations and projects", links: [
        { label: "Bathroom Renovations", href: "/bathroom-renovations/" },
        { label: "Kitchen Renovation Plumbing", href: "/residential-plumbing/#kitchens" },
        { label: "Water Quality and Filters", href: "/contact-us/#quote", enquiry: true },
        { label: "Water Filter Installation", href: "/contact-us/#quote", enquiry: true },
        { label: "Water Filter Servicing and Repairs", href: "/contact-us/#quote", enquiry: true },
        { label: "New Build Plumbing", href: "/new-builds/" },
        { label: "Light Commercial Plumbing", href: "/commercial/" },
      ] },
    ],
  },
  {
    label: "Hot Water", href: "/services/#hot-water", groups: [
      { heading: "Hot water systems", links: [
        { label: "Heat Pump Hot Water", href: "/contact-us/#quote", enquiry: true },
        { label: "Continuous Flow Hot Water", href: "/gasfitting/#hot-water" },
        { label: "Electric Hot Water Cylinders", href: "/services/#hot-water" },
        { label: "Gas Storage Water Heaters", href: "/contact-us/#quote", enquiry: true },
      ] },
      { heading: "Repairs and replacements", links: [
        { label: "Hot Water Repairs and Replacements", href: "/plumbing-maintenance/#cylinders" },
      ] },
    ],
  },
  {
    label: "Gas", href: "/gasfitting/", groups: [
      { heading: "Gasfitting", links: [
        { label: "Residential and Light Commercial Gasfitting", href: "/gasfitting/" },
        { label: "Gas Appliance Installation", href: "/gasfitting/#appliances" },
        { label: "LPG and Gas Bottle Installation", href: "/contact-us/#quote", enquiry: true },
        { label: "Gas Safety and Certification", href: "/contact-us/#quote", enquiry: true },
        { label: "Gas and General Plumbing", href: "/residential-plumbing/" },
      ] },
      { heading: "Gas cooking", links: [
        { label: "Gas Cooking Appliances", href: "/gasfitting/#appliances" },
      ] },
      { heading: "Gas heating", links: [
        { label: "Gas Fireplaces", href: "/contact-us/#quote", enquiry: true },
        { label: "Gas Space Heaters", href: "/gasfitting/#appliances" },
      ] },
      { heading: "Gas hot water", links: [
        { label: "Gas Continuous Flow Water Heaters", href: "/gasfitting/#hot-water" },
        { label: "Gas Storage Water Heaters", href: "/contact-us/#quote", enquiry: true },
      ] },
    ],
  },
  {
    label: "Maintenance", href: "/plumbing-maintenance/", groups: [
      { heading: "Home repairs", links: [
        { label: "Home Plumbing Maintenance", href: "/plumbing-maintenance/" },
      ] },
      { heading: "Rental and commercial properties", links: [
        { label: "Plumbing for Landlords and Property Managers", href: "/plumbing-maintenance/#upkeep" },
        { label: "Light Commercial Maintenance", href: "/commercial/#maintenance" },
      ] },
    ],
  },
  {
    label: "More", href: "/services/", groups: [
      { heading: "Explore Chatfield", links: [
        { label: "Service Areas", href: "/#service-areas" },
        { label: "Our Work", href: "/gallery/" },
        { label: "Light Commercial", href: "/commercial/" },
        { label: "New Builds", href: "/new-builds/" },
        { label: "Pricing and FAQs", href: "/#faqs" },
        { label: "All Services", href: "/services/" },
      ] },
    ],
  },
];
