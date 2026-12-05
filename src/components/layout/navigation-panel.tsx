import type { NavigationMenu } from "@/lib/content/navigation";
import { ContactActions } from "@/components/ui/contact-actions";
import { ResponsiveImage } from "@/components/ui/responsive-image";
import { getDocumentPage } from "@/lib/content/document-pages";

// Static panel content stays server-rendered. Native links avoid hydrating
// dozens of closed-menu link components or prefetching unseen destinations.
export function NavigationPanel({ menu }: { menu: NavigationMenu }) {
  const image = getDocumentPage(menu.href.split("/").filter(Boolean)[0] ?? "")?.image;
  return <>
    <div className="menu-panel-main">
      <div className={`menu-groups${menu.groups.length > 2 ? " menu-groups--four" : ""}`}>
        {menu.groups.map((group) => <section className="menu-group" key={group.heading} aria-label={group.heading}>
          <p className="menu-group-title">{group.heading}</p>
          <ul>{group.links.map((link) => <li key={link.label}><a href={link.href} data-menu-link>
            <span>{link.label}{link.enquiry && <small>Enquire about this service</small>}</span>
          </a></li>)}</ul>
        </section>)}
      </div>
      {image && <figure className="menu-photo">
        <ResponsiveImage src={image.src} alt={image.alt} fill quality={90} loading="lazy"
          sizes="(max-width: 767px) calc(100vw - 5rem), (max-width: 1279px) 576px, 384px" />
      </figure>}
    </div>
    <div className="menu-panel-footer"><span>Tell us about your property or project.</span><ContactActions/></div>
  </>;
}
