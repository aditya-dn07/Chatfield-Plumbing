"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { QuoteIcon } from "@/components/visuals/icons";
import styles from "./quote-popup.module.css";

export function QuotePopup({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const onContactPage = pathname.replace(/\/$/, "") === "/contact-us";
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const scrollStyle = useRef<{ overflow: string; paddingRight: string } | null>(null);

  function restorePage() {
    if (scrollStyle.current) {
      document.body.style.overflow = scrollStyle.current.overflow;
      document.body.style.paddingRight = scrollStyle.current.paddingRight;
      scrollStyle.current = null;
    }
    const previous = opener.current;
    opener.current = null;
    if (previous?.isConnected) {
      const closedMenu = previous.closest<HTMLDetailsElement>("details:not([open])");
      const focusTarget = closedMenu?.querySelector<HTMLElement>(":scope > summary") ?? previous;
      focusTarget.focus({ preventScroll: true });
    }
  }

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;

    function isQuoteLink(link: HTMLAnchorElement) {
      const target = new URL(link.href, window.location.href);
      const targetPath = target.pathname.replace(/\/$/, "");
      return target.origin === window.location.origin && target.hash === "#quote"
        && (targetPath === "/contact-us" || targetPath === pathname.replace(/\/$/, ""));
    }

    const links = onContactPage ? [] : [...document.querySelectorAll<HTMLAnchorElement>("a[href]:not([data-quote-sticky])")].filter(isQuoteLink);
    const originalAttributes = links.map(link => ({ link, popup: link.getAttribute("aria-haspopup"), controls: link.getAttribute("aria-controls") }));
    links.forEach(link => {
      link.setAttribute("aria-haspopup", "dialog");
      link.setAttribute("aria-controls", "quote-popup");
    });

    function openQuote(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self") || !isQuoteLink(link)) return;
      if (onContactPage) {
        const section = document.getElementById("quote");
        if (!section) return;
        event.preventDefault();
        if (window.location.hash !== "#quote") window.history.pushState(null, "", "#quote");
        section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
        section.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
        return;
      }
      if (!element?.showModal) return;
      // Capture before Next's link handler; original URLs still work without JS.
      event.preventDefault();
      if (element.open) return;
      opener.current = link;
      scrollStyle.current = { overflow: document.body.style.overflow, paddingRight: document.body.style.paddingRight };
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbar > 0) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbar}px`;
      document.body.style.overflow = "hidden";
      element.showModal();
      element.querySelector<HTMLElement>("[data-quote-popup-body]")?.scrollTo({ top: 0, behavior: "instant" });
      element.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
    }

    document.addEventListener("click", openQuote, true);
    return () => {
      document.removeEventListener("click", openQuote, true);
      originalAttributes.forEach(({ link, popup, controls }) => {
        if (popup === null) link.removeAttribute("aria-haspopup"); else link.setAttribute("aria-haspopup", popup);
        if (controls === null) link.removeAttribute("aria-controls"); else link.setAttribute("aria-controls", controls);
      });
      opener.current = null;
      if (element.open) element.close();
      restorePage();
    };
  }, [onContactPage, pathname]);

  return <>
    <Link prefetch={false} className={`button button--primary ${styles.sticky}`} href="/contact-us/#quote" data-quote-sticky
      aria-haspopup={onContactPage ? undefined : "dialog"} aria-controls={onContactPage ? undefined : "quote-popup"}>
      <QuoteIcon />Get a Quote
    </Link>
    <dialog id="quote-popup" className={styles.dialog} ref={dialog} aria-labelledby="quote-popup-title" aria-modal="true" onClose={restorePage}
      onKeyDown={event => {
        if (event.key !== "Tab" || event.ctrlKey || event.metaKey || event.altKey) return;
        const controls = [...event.currentTarget.querySelectorAll<HTMLElement>("a[href],button,input,select,textarea,[tabindex]")]
          .filter(control => control.tabIndex >= 0 && !control.matches(":disabled") && control.getClientRects().length > 0);
        const target = event.shiftKey ? controls.at(-1) : controls[0];
        const boundary = event.shiftKey ? controls[0] : controls.at(-1);
        if (target && document.activeElement === boundary) {
          event.preventDefault();
          target.focus();
        }
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
      }}>
      <div className={styles.header}>
        <h2 id="quote-popup-title">Get a Quote</h2>
        <button type="button" className={styles.close} aria-label="Close quote form" onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <div className={styles.body} data-quote-popup-body>{children}</div>
    </dialog>
  </>;
}
