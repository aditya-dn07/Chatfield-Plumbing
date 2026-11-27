import Image from "next/image";
import Link from "next/link";
import { homepage } from "@/lib/content/homepage";
import { business, navigation, serviceNavigation } from "@/lib/content/business";
import { ContactIcon } from "@/components/visuals/icons";
import { Bubbles, EdgePipe, WaterRibbon } from "@/components/visuals/section-accents";

export function SiteFooter() {
  return <footer className="site-footer site-footer--complete">
    <div className="footer-background" aria-hidden="true"><WaterRibbon /><Bubbles /><EdgePipe /></div>
    <div className="container footer-grid">
      <div className="footer-brand"><Link href="/" aria-label={`${business.name}, home`}><Image src={business.footerLogo.src} width={business.footerLogo.width} height={business.footerLogo.height} alt={business.name} unoptimized /></Link><p>Plumbing, drainage and gasfitting.<br />Across the Wellington region.</p><Link className="footer-quote" href="/contact-us/#quote">Request a quote <span aria-hidden="true">→</span></Link></div>
      <nav aria-label="Footer navigation"><h2>Explore</h2><ul>{[navigation[0], { label: "Services", href: "/services/" }, ...navigation.slice(1)].map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></nav>
      <nav aria-label="Footer services"><h2>Our services</h2><ul>{serviceNavigation.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></nav>
      <div className="footer-contact"><h2>Get in touch</h2><a href={business.phone.href}><ContactIcon name="phone" />{business.phone.label}</a><a href={business.email.href}><ContactIcon name="email" />{business.email.label}</a><p><ContactIcon name="location" />{business.region}, New Zealand</p><p className="footer-hours">{business.hours}</p><a className="footer-social" href={business.facebook}>Find us on Facebook</a></div>
    </div>
    <div className="container footer-bottom"><small>© {new Date().getFullYear()} {business.legalName}</small><Link className="footer-privacy" href="/contact-us/#privacy">Enquiry privacy</Link><a className="footer-marketing" href="https://digitalneighbour.nz/" target="_blank" rel="noopener noreferrer">Digital Marketing By <span>Digital Neighbour</span><span className="sr-only"> (opens in a new tab)</span></a></div>
    <div className="container footer-credits"><details className="photo-credits"><summary>Photography credits</summary><p>Fixture service photo: <a href="https://www.pexels.com/photo/modern-chrome-kitchen-faucet-with-running-water-34295401/">Zulfugar Karimov / Pexels</a>. Service detail photographs retained from the <a href={business.sourceUrl}>existing website</a>; they are not presented as verified Chatfield projects or team portraits. Homepage hero: AI-generated illustrative fixture scene for local design review, not a completed Chatfield project. Wellington panorama (2010): <a href={homepage.areas.image.creditUrl}>{homepage.areas.image.credit}</a>, <a href={homepage.areas.image.licenceUrl}>{homepage.areas.image.licence}</a>, cropped for display.</p></details></div>
  </footer>;
}
