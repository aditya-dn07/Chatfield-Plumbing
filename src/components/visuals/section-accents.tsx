import { useId } from "react";

export function SectionEmblem({ label }: { label: string }) {
  const paths: Record<string, string> = {
    "Local Plumbers": "M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13ZM9 15c0 2 1 3 3 3",
    "Local Specialists": "m5 3 4 4-2 3-3-2-2-4a6 6 0 0 0 7 9l9 9 3-3-9-9a6 6 0 0 0-7-7Zm10 5 4-5 3 3-5 4M3 21l6-6",
    "Our Services": "M3 20v-5a6 6 0 0 1 6-6h12v5H9v6H3Zm8-11V5m-4 0h8m-4-3v5M18 18v3",
    "Common Problems": "M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13ZM9 15c0 2 1 3 3 3",
    "Our Process": "m9 3 1-2h4l1 2 3 1 2 3-1 2 1 3 2 1-1 4-3 1-2 2-3-1-3 1-2-2-3-1-1-4 2-1 1-3-1-2 2-3 3-1ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
    "Why Choose Us": "M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6l-9-4Zm-4 10 3 3 5-6",
    "Service Areas": "M12 22s8-8 8-13a8 8 0 0 0-16 0c0 5 8 13 8 13ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
    "Common Questions": "M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-6 4v-4H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM7 10h.1m4.9 0h.1m4.9 0h.1",
    "Get Started": "M8 4H4v18h16V4h-4M8 2h8v5H8V2Zm0 9h8m-8 4h8m-8 4h5",
  };
  return <svg className="section-emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[label] ?? paths["Our Services"]} /></svg>;
}

export function WaterRibbon({ className = "" }: { className?: string }) {
  const id = useId();
  return <svg className={`water-ribbon ${className}`} viewBox="0 0 600 150" fill="none" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs><linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#029ce5" stopOpacity=".85"/><stop offset=".3" stopColor="#a2e6ff" stopOpacity=".9"/><stop offset="1" stopColor="#eaf8ff" stopOpacity=".1"/></linearGradient></defs>
    <path d="M0 29C90 0 170 122 330 84S475 25 600 58v92H0Z" fill={`url(#${id}-water)`}/>
    <path d="M0 30C90 0 170 122 330 84S475 25 600 58" stroke="#169bd7" strokeWidth="3"/>
    <path d="M0 35C90 5 170 127 330 89S475 30 600 63" stroke="white" strokeWidth="4"/>
    <path d="M0 45C100 24 175 135 335 98S485 41 600 75" stroke="#5bc4f1" strokeWidth="6"/>
    <path d="M0 55C105 35 182 143 342 108S495 52 600 87" stroke="white" strokeOpacity=".9" strokeWidth="2"/>
    <path d="M0 73C123 55 190 149 350 120S508 69 600 105" stroke="#b3eaff" strokeWidth="8"/>
  </svg>;
}

export function Bubbles({ className = "" }: { className?: string }) {
  const id = useId();
  return <svg className={`water-bubbles ${className}`} viewBox="0 0 130 140" fill="none" aria-hidden="true" focusable="false">
    <defs><radialGradient id={`${id}-bubble`} cx="35%" cy="25%" r="75%"><stop stopColor="white" stopOpacity=".15"/><stop offset=".65" stopColor="#e1f7ff" stopOpacity=".25"/><stop offset=".89" stopColor="#69c7f0" stopOpacity=".8"/><stop offset="1" stopColor="#d5f5ff"/></radialGradient></defs>
    <g fill={`url(#${id}-bubble)`} stroke="#5db9e9" strokeWidth="1"><circle cx="58" cy="90" r="19"/><circle cx="94" cy="45" r="9"/><circle cx="23" cy="115" r="5"/><circle cx="110" cy="13" r="3"/><circle cx="104" cy="105" r="4"/><circle cx="25" cy="68" r="3"/></g>
    <g stroke="white" strokeWidth="3" strokeLinecap="round"><path d="M46 87c0-6 3-10 9-11M88 43c0-3 2-5 4-5"/></g>
    <path d="M63 106c7-2 11-6 12-12" stroke="#008fce" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>;
}

export function EdgePipe({ className = "" }: { className?: string }) {
  const id = useId();
  return <svg className={`edge-pipe ${className}`} viewBox="0 0 170 230" fill="none" aria-hidden="true" focusable="false">
    <defs><linearGradient id={`${id}-pipe`} x1="0" y1="0" x2="1" y2=".4"><stop stopColor="#1b94d2"/><stop offset=".25" stopColor="#afddfa"/><stop offset=".48" stopColor="white"/><stop offset=".7" stopColor="#b6e7ff"/><stop offset="1" stopColor="#2d9bd9"/></linearGradient></defs>
    <path d="M172 16h-18a20 20 0 0 0-20 20v114a20 20 0 0 1-20 20H40a20 20 0 0 0-20 20v40" stroke="#499fd6" strokeWidth="18"/>
    <path d="M172 16h-18a20 20 0 0 0-20 20v114a20 20 0 0 1-20 20H40a20 20 0 0 0-20 20v40" stroke={`url(#${id}-pipe)`} strokeWidth="14"/>
    <path d="M170 12h-16a16 16 0 0 0-16 16v120" stroke="white" strokeWidth="2"/>
    <g stroke="#78b4df" fill="#d6efff"><path d="M123 51h22v7h-22zM123 124h22v7h-22zM79 159h7v22h-7zM9 205h22v7H9z"/></g>
  </svg>;
}

export function FooterTap() {
  const id = useId();
  return <svg className="footer-tap" viewBox="0 0 180 200" fill="none" aria-hidden="true" focusable="false">
    <defs><linearGradient id={`${id}-tap`}><stop stopColor="#228fc9"/><stop offset=".3" stopColor="#d0edff"/><stop offset=".5" stopColor="white"/><stop offset=".75" stopColor="#a1d8f7"/><stop offset="1" stopColor="#318cc0"/></linearGradient></defs>
    <path d="M152 202V42a25 25 0 0 0-25-25H78a25 25 0 0 0-25 25v26" stroke="#267eb5" strokeWidth="20"/>
    <path d="M152 202V42a25 25 0 0 0-25-25H78a25 25 0 0 0-25 25v26" stroke={`url(#${id}-tap)`} strokeWidth="16"/>
    <g fill="#c9eaff" stroke="#408dbd" strokeWidth="1.5"><path d="M140 75h24v8h-24zM96 5h8v24h-8zM41 60h24v9H41z"/></g>
    <path d="M51 74c-5 20-17 29-21 43-3 12-13 17-24 10 12 17 33 12 36-1 4-18 4-31 13-47" fill="#c0edff" fillOpacity=".75" stroke="#72c4ec"/>
    <path d="M50 80c-5 20-11 24-14 36" stroke="white" strokeWidth="3" strokeLinecap="round"/>
  </svg>;
}
