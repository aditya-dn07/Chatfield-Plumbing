import { ServiceAreaMap } from "@/components/layout/service-area-map";
import { documentPages } from "@/lib/content/document-pages";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { NavigationPanel } from "@/components/layout/navigation-panel";
import { business } from "@/lib/content/business";
import { navigationMenus } from "@/lib/content/navigation";
import { QuotePopup } from "@/components/forms/quote-popup";
import { ContactQuoteForm } from "@/components/forms/contact-quote-form";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  const groupForMenu: Record<string, string> = { Plumbing: "plumbing", "Hot Water": "hot-water", Gas: "gas", Maintenance: "maintenance", More: "other" };
  const menus = navigationMenus.map((menu) => ({
    label: menu.label,
    href: menu.href,
    activePaths: documentPages.filter((page) => page.group === groupForMenu[menu.label] && !["about", "contact-us"].includes(page.slug)).map((page) => `/${page.slug}/`),
    content: <NavigationPanel menu={menu} />,
  }));
  return <><a className="skip-link" href="#main-content">Skip to main content</a><SiteHeader name={business.name} logo={business.headerLogo} phone={business.phone} menus={menus} />{children}<ServiceAreaMap/><SiteFooter /><QuotePopup><ContactQuoteForm idPrefix="quote-popup"/></QuotePopup></>;
}
