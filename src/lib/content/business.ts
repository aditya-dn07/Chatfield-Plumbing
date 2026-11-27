import type { ContentLink } from "./types";

// Website-sourced facts for this local review; final owner sign-off remains pending.
export const business = {
  name: "Chatfield Plumbing & Gas",
  legalName: "Chatfield Plumbing and Gas Limited",
  canonicalOrigin: "https://chatfieldplumbing.co.nz",
  logo: { src: "/brand/chatfield-logo-supplied.webp", width: 620, height: 282 },
  headerLogo: { src: "/brand/chatfield-logo-supplied.webp", width: 620, height: 282 },
  footerLogo: { src: "/brand/chatfield-logo-footer-white.svg", width: 1860, height: 846 },
  phone: { label: "04 979 6576", href: "tel:+6449796576", kind: "office" },
  email: { label: "richard@cpg.kiwi", href: "mailto:richard@cpg.kiwi" },
  region: "Wellington region",
  hours: "Monday to Friday, 7:30 am to 4:30 pm",
  facebook: "https://www.facebook.com/Chatfield2016/",
  founder: "Richard Chatfield",
  foundedYear: 2016,
  sourceUrl: "https://chatfieldplumbing.co.nz/",
} as const;

export const navigation: ContentLink[] = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact-us/" },
];

export const serviceNavigation: ContentLink[] = [
  { label: "Residential plumbing", href: "/residential-plumbing/" },
  { label: "Commercial plumbing", href: "/commercial/" },
  { label: "Bathroom renovations", href: "/bathroom-renovations/" },
  { label: "Repairs & maintenance", href: "/plumbing-maintenance/" },
  { label: "New builds", href: "/new-builds/" },
  { label: "Gasfitting", href: "/gasfitting/" },
];

// Editorial review notes are not rendered as business claims or sent to analytics.
export const businessReviewNotes = [
  "Use the consistently published office number for this review. Mobile variants 022 043 0164, 022 043 0126 and 022 043 02164 conflict; owner must confirm the mobile before publication.",
  "Do not publish 24/7 claims: maintenance copy conflicts with appointment-only after-hours wording.",
  "No current staff roster, owner portrait, verified project photographs or public street address has been supplied.",
  "Founder/year, contact details, hours and exact coverage need final owner sign-off. Do not infer specific suburb coverage.",
] as const;
