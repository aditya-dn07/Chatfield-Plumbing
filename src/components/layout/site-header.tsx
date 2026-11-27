"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type MouseEvent, type PointerEvent as ReactPointerEvent, type FocusEvent } from "react";
import type { ContentLink } from "@/lib/content/types";
import { Chevron, ContactIcon } from "@/components/visuals/icons";

interface HeaderProps {
  name: string;
  logo: { src: string; width: number; height: number };
  phone: { label: string; href: string };
  links: ContentLink[];
  services: ContentLink[];
}

export function SiteHeader({ name, logo, phone, links, services }: HeaderProps) {
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const current = (href: string) => pathname === href || (href !== "/" && pathname === href.slice(0, -1));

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

  return <header className="site-header site-header--home" ref={header} onClick={closeOnNavigation}>
    <div className="container header-inner">
      <Link className="brand-link" href="/" aria-label={`${name}, home`}><Image src={logo.src} width={logo.width} height={logo.height} alt={name} unoptimized /></Link>
      <nav className="desktop-navigation" aria-label="Main navigation">
        <Link href="/" aria-current={current("/") ? "page" : undefined}>Home</Link>
        <div className="services-navigation" onPointerEnter={openOnHover} onPointerLeave={closeOnLeave} onBlur={closeOnBlur}>
          <Link href="/services/" aria-current={current("/services/") ? "page" : undefined}>Services</Link>
          <details className="services-disclosure"><summary aria-label="Show service pages"><Chevron /></summary>
            <ul className="services-menu">{services.map((link) => <li key={link.href}><Link href={link.href} aria-current={current(link.href) ? "page" : undefined}>{link.label}</Link></li>)}</ul>
          </details>
        </div>
        {links.filter((link) => link.href !== "/").map((link) => <Link href={link.href} aria-current={current(link.href) ? "page" : undefined} key={link.href}>{link.label}</Link>)}
      </nav>
      <div className="header-actions">
        <a className="button button--primary header-phone" href={phone.href}><ContactIcon name="phone" /><span className="phone-label">{phone.label}</span><span className="sr-only mobile-call-label">Call {phone.label}</span></a>
        <details className="mobile-navigation">
          <summary aria-label="Navigation menu"><span className="menu-lines" aria-hidden="true" /><span className="sr-only">Menu</span></summary>
          <nav className="mobile-menu" aria-label="Mobile navigation">
            <Link href="/" aria-current={current("/") ? "page" : undefined}>Home</Link>
            <div className="mobile-service-group"><Link href="/services/" aria-current={current("/services/") ? "page" : undefined}>Services overview</Link><details><summary>Service pages <Chevron /></summary><ul>{services.map((link) => <li key={link.href}><Link href={link.href} aria-current={current(link.href) ? "page" : undefined}>{link.label}</Link></li>)}</ul></details></div>
            {links.filter((link) => link.href !== "/").map((link) => <Link href={link.href} aria-current={current(link.href) ? "page" : undefined} key={link.href}>{link.label}</Link>)}
          </nav>
        </details>
      </div>
    </div>
  </header>;
}
