import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { business, navigation, serviceNavigation } from "@/lib/content/business";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return <><a className="skip-link" href="#main-content">Skip to main content</a><SiteHeader name={business.name} logo={business.headerLogo} phone={business.phone} links={navigation} services={serviceNavigation} />{children}<SiteFooter /></>;
}
