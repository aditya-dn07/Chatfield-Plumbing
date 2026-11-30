import { FacebookLink } from "@/components/ui/facebook-link";
import { ResponsiveImage as Image } from "@/components/ui/responsive-image";
import Link from "next/link";
import { business } from "@/lib/content/business";
import { footerExploreLinks, navigationMenus, type MenuLink } from "@/lib/content/navigation";
import { ContactIcon } from "@/components/visuals/icons";
import { Bubbles, EdgePipe, WaterRibbon } from "@/components/visuals/section-accents";

function FooterLinks({ links }: { links: readonly MenuLink[] }) {
  return <ul className="footer-links">{links.map((link) => <li key={link.label}><a href={link.href}>{link.label}{link.enquiry && <small>Enquire about this service</small>}</a></li>)}</ul>;
}

export function SiteFooter() {
  const services = navigationMenus.filter((menu) => menu.label !== "More");
  const usefulLinks = navigationMenus.find((menu) => menu.label === "More")?.groups.flatMap((group) => group.links) ?? [];
  return <footer className="site-footer site-footer--complete site-footer--updated">
    <div className="footer-background" aria-hidden="true"><WaterRibbon /><Bubbles /><EdgePipe /></div>
    <div className="container footer-grid">
      <div className="footer-brand"><Link prefetch={false} href="/" aria-label={`${business.name}, home`}><Image src={business.footerLogo.src} width={business.footerLogo.width} height={business.footerLogo.height} alt={business.name} unoptimized /></Link><p>Locally owned plumbing, drainage and gasfitting across Wellington and the Hutt Valley, for everyday repairs, renovations and new installations.</p><FacebookLink className="footer-social"/></div>
      <nav aria-label="Footer navigation"><h2>Explore</h2><FooterLinks links={footerExploreLinks} /></nav>
      <nav aria-label="Footer services"><h2>Services</h2><FooterLinks links={services} /></nav>
      <nav className="footer-useful-links" aria-label="Footer useful links"><h2>Useful Links</h2><FooterLinks links={usefulLinks} /></nav>
      <div className="footer-contact"><h2>Get in touch</h2><a href={business.phone.href}><ContactIcon name="phone" />{business.phone.label}</a><a href={business.email.href}><ContactIcon name="email" />{business.email.label}</a><p><ContactIcon name="location" />{business.region}, New Zealand</p><p className="footer-hours"><ContactIcon name="clock"/><span>{business.hours}</span></p></div>
    </div>
    <div className="container footer-bottom"><small>© {new Date().getFullYear()} {business.legalName}</small><a className="footer-marketing" href="https://digitalneighbour.nz/" target="_blank" rel="noopener noreferrer">Digital Marketing By <span>Digital Neighbour</span><span className="sr-only"> (opens in a new tab)</span></a></div>
  </footer>;
}
