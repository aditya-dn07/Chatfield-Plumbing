import type { ServiceIconName } from "@/lib/content/types";

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <svg className={`service-icon service-icon--${name}`} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {name === "water" && <><path d="M24 5C20 12 11 21 11 29a13 13 0 0 0 26 0C37 21 28 12 24 5Z"/><path className="icon-detail" d="M17 28c0 5 3 8 7 8"/></>}
      {name === "drain" && <><ellipse cx="24" cy="23" rx="19" ry="13"/><ellipse cx="24" cy="23" rx="14" ry="9"/><path className="icon-detail" d="M18 18h4m4 0h4m-15 5h6m6 0h6m-15 5h4m4 0h4"/></>}
      {name === "flame" && <><path d="M27 4c1 11-12 13-12 25a10 10 0 0 0 5 9c-2-9 8-10 7-18 7 6 11 12 7 20 7-4 8-10 6-15-1-4-5-7-6-11-1 4-3 5-5 6 3-6 1-12-2-16Z"/></>}
      {name === "hot-water" && <><ellipse cx="24" cy="9" rx="11" ry="4"/><path d="M13 9v29c0 5 22 5 22 0V9M19 43v2m10-2v2"/><path d="M24 18c-1 3-4 5-4 8a4 4 0 0 0 8 0c0-3-3-5-4-8Z"/><path className="icon-detail" d="M21 36h6"/></>}
      {name === "tools" && <><path d="m10 7 7 7-3 5-5-3-5-7a10 10 0 0 0 12 14l17 17a4 4 0 0 0 6-6L22 17A10 10 0 0 0 10 7Z"/><path d="m29 17 7-9 5 4-8 8M9 37l10-10m-5 14 9-10"/></>}
      {name === "bath" && <><path d="M5 23h38M8 23l2 10c1 6 5 8 14 8s13-2 14-8l2-10M14 41l-2 4m22-4 2 4M34 23V10a5 5 0 0 1 10 0v3h-6"/><path className="icon-detail" d="M18 29h12"/></>}
      {name === "building" && <><path d="M8 43V8h25v35M33 21h8v22M4 43h40M18 43V32h7v11M15 15h3m8 0h1m-12 8h3m8 0h1m10 6h1m-1 7h1" /></>}
      {name === "plans" && <><path d="M9 5h23l8 8v30H9V5Zm23 0v9h8M15 22h18v15H15V22Zm10 0v8h8m-18 0h5m3 7v-7" /></>}
      {name === "roof" && <><path d="m5 23 17-15 17 15M8 23h31v6h-7m7-6h4v19h-8M13 23v17m0-7h14M43 35h-4" /></>}
    </svg>
  );
}

export function ContactIcon({ name }: { name: "phone" | "email" | "location" | "clock" }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name === "phone" && <path d="m6 3 4 4-2 3a14 14 0 0 0 6 6l3-2 4 4-2 3C10 23 1 14 3 5l3-2Z"/>}
    {name === "email" && <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}
    {name === "location" && <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>}
    {name === "clock" && <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>}
  </svg>;
}

export function Chevron() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m4 6 4 4 4-4"/></svg>;
}

export function BusinessFactIcon({ name }: { name: "owner" | "location" | "home" | "calendar" }) {
  if (name === "location") return <ContactIcon name="location" />;
  return <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name === "owner" && <><circle cx="16" cy="10" r="5" /><path d="M5 28v-3c0-11 22-11 22 0v3H5Z" /></>}
    {name === "home" && <><path d="m3 15 13-11 13 11M7 13v15h18V13M13 28V18h6v10" /></>}
    {name === "calendar" && <><rect x="5" y="7" width="22" height="22" rx="3" /><path d="M10 3v8m12-8v8M5 15h22m-16 6h2m6 0h2m-10 4h2" /></>}
  </svg>;
}

export function QuoteIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-6 4v-4H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/><path d="M7 10h.1m4.9 0h.1m4.9 0h.1"/></svg>;
}
