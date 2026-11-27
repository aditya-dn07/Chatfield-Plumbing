import type { NavigationMenu } from "@/lib/content/navigation";
import Link from "next/link";

// Static panel content stays server-rendered. Native links avoid hydrating
// dozens of closed-menu link components or prefetching unseen destinations.
export function NavigationPanel({ menu }: { menu: NavigationMenu }) {
  return <>
    <div className={`menu-groups${menu.groups.length > 2 ? " menu-groups--four" : ""}`}>
      {menu.groups.map((group) => <section className="menu-group" key={group.heading} aria-label={group.heading}>
        <p className="menu-group-title">{group.heading}</p>
        <ul>{group.links.map((link) => <li key={link.label}><a href={link.href} data-menu-link>
          <span>{link.label}{link.enquiry && <small>Enquire about this service</small>}</span>
        </a></li>)}</ul>
      </section>)}
    </div>
    <div className="menu-panel-footer"><span>Tell us about your property or project.</span><Link prefetch={false} className="button button--primary" href="/contact-us/#quote">Get a Quote</Link></div>
  </>;
}
