"use client";

import { ResponsiveImage as Image } from "@/components/ui/responsive-image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode, type MouseEvent, type PointerEvent as ReactPointerEvent, type FocusEvent, type SyntheticEvent } from "react";
import type { ContentLink } from "@/lib/content/types";
import { Chevron, ContactIcon, QuoteIcon } from "@/components/visuals/icons";

interface HeaderProps {
  name: string;
  logo: { src: string; width: number; height: number };
  phone: { label: string; href: string };
  menus: (ContentLink & { content: ReactNode; activePaths: string[] })[];
}

export function SiteHeader({ name, logo, phone, menus }: HeaderProps) {
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const current = (href: string) => pathname === href || (href !== "/" && pathname === href.slice(0, -1));
  const activeCategory = (menu: HeaderProps["menus"][number]) => menu.activePaths.some(current);
  const primaryMenus = menus.filter((menu) => menu.label !== "More");
  const moreMenu = menus.find((menu) => menu.label === "More");

  useEffect(() => {
    header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((element) => { element.open = false; });
    header.current?.querySelectorAll<HTMLAnchorElement>("a[data-menu-link]").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === pathname || (href !== "/" && href?.slice(0, -1) === pathname)) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }, [pathname]);

  function openExclusively(event: SyntheticEvent<HTMLDetailsElement>) {
    if (!event.currentTarget.open) return;
    header.current?.querySelectorAll<HTMLDetailsElement>("details[data-menu-disclosure][open]").forEach((element) => {
      if (element !== event.currentTarget) element.open = false;
    });
  }

  useEffect(() => {
    function dismiss(event: PointerEvent | KeyboardEvent) {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof PointerEvent && header.current?.contains(event.target as Node)) return;
      const open = header.current?.querySelectorAll<HTMLDetailsElement>("details[open]");
      if (event instanceof KeyboardEvent) {
        const focusedDetails = header.current?.querySelector(".mobile-navigation[open]") ?? document.activeElement?.closest("details[open]");
        focusedDetails?.querySelector<HTMLElement>("summary")?.focus();
      }
      open?.forEach((element) => { element.open = false; });
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  function closeOnNavigation(event: MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("a")) header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((element) => { element.open = false; });
  }

  function openOnHover(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const disclosure = event.currentTarget.querySelector("details");
      if (disclosure) disclosure.open = true;
    }
  }

  function closeOnLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.currentTarget.contains(document.activeElement)) return;
    const disclosure = event.currentTarget.querySelector("details");
    if (disclosure) disclosure.open = false;
  }

  function closeOnBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    const disclosure = event.currentTarget.querySelector("details");
    if (disclosure) disclosure.open = false;
  }

  function desktopMenu(menu: HeaderProps["menus"][number]) {
    const id = `desktop-menu-${menu.label.toLowerCase().replaceAll(" ", "-")}`;
    return <div className={`menu-category${activeCategory(menu) ? " menu-category--active" : ""}`} key={menu.label} onPointerEnter={openOnHover} onPointerLeave={closeOnLeave} onBlur={closeOnBlur}>
      <Link prefetch={false} href={menu.href} aria-current={current(menu.href) ? "page" : activeCategory(menu) ? "location" : undefined}>{menu.label}</Link>
      <details className="menu-disclosure" name="desktop-service-menus" data-menu-disclosure onToggle={openExclusively}>
        <summary aria-label={`${menu.label} submenu`} aria-controls={id}><Chevron /></summary>
        <div className="mega-menu" id={id} aria-label={`${menu.label} menu`}>{menu.content}</div>
      </details>
    </div>;
  }

  function mobileMenu(menu: HeaderProps["menus"][number]) {
    return <details className={`mobile-mega-disclosure${activeCategory(menu) ? " mobile-mega-disclosure--active" : ""}`} name="mobile-service-menus" data-menu-disclosure onToggle={openExclusively} key={menu.label}>
      <summary aria-current={activeCategory(menu) ? "location" : undefined}>{menu.label}<Chevron /></summary>
      <div className="mobile-menu-panel"><Link prefetch={false} className="mobile-category-overview" href={menu.href}>Explore {menu.label === "More" ? "all services" : menu.label}</Link>{menu.content}</div>
    </details>;
  }

  return <header className="site-header site-header--home site-header--mega" ref={header} onClick={closeOnNavigation}>
    <div className="container header-inner">
      <Link prefetch={false} className="brand-link" href="/" aria-label={`${name}, home`}><Image src={logo.src} width={logo.width} height={logo.height} alt={name} loading="eager" quality={90} sizes="(max-width: 374px) 136px, (max-width: 767px) 148px, 196px" /></Link>
      <nav className="desktop-navigation" aria-label="Main navigation">
        <Link prefetch={false} href="/" aria-current={current("/") ? "page" : undefined}>Home</Link>
        {primaryMenus.map(desktopMenu)}
        <Link prefetch={false} href="/about/" aria-current={current("/about/") ? "page" : undefined}>About</Link>
        <Link prefetch={false} href="/contact-us/" aria-current={current("/contact-us/") ? "page" : undefined}>Contact</Link>
        {moreMenu && desktopMenu(moreMenu)}
      </nav>
      <div className="header-actions">
        <Link prefetch={false} className="button button--primary header-quote" href="/contact-us/#quote"><QuoteIcon/>Get a Quote</Link>
        <a className="button button--secondary header-phone" href={phone.href}><ContactIcon name="phone" /><span className="phone-label">{phone.label}</span><span className="sr-only mobile-call-label">Call {phone.label}</span></a>
        <details className="mobile-navigation">
          <summary aria-label="Navigation menu"><span className="menu-lines" aria-hidden="true" /><span className="sr-only">Menu</span></summary>
          <nav className="mobile-menu" aria-label="Mobile navigation">
            <Link prefetch={false} href="/" aria-current={current("/") ? "page" : undefined}>Home</Link>
            {primaryMenus.map(mobileMenu)}
            <Link prefetch={false} href="/about/" aria-current={current("/about/") ? "page" : undefined}>About</Link>
            <Link prefetch={false} href="/contact-us/" aria-current={current("/contact-us/") ? "page" : undefined}>Contact</Link>
            {moreMenu && mobileMenu(moreMenu)}
            <Link prefetch={false} className="button button--primary mobile-menu-quote" href="/contact-us/#quote"><QuoteIcon/>Get a Quote</Link>
            <a className="button button--secondary mobile-menu-call" href={phone.href}><ContactIcon name="phone"/>{phone.label}</a>
          </nav>
        </details>
      </div>
    </div>
  </header>;
}
