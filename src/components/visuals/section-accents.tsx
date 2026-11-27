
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

// Cached decorative vectors keep repeated SVG trees out of HTML and hydration.
function Decoration({ name, className, width, height }: { name: string; className: string; width: number; height: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- Static SVG decoration needs no image optimiser or client component.
  return <img src={`/decorations/${name}.svg`} className={className} width={width} height={height} alt="" aria-hidden="true" loading="lazy" decoding="async" />;
}

export function WaterRibbon({ className = "" }: { className?: string }) {
  return <Decoration name="water-ribbon" className={`water-ribbon ${className}`} width={600} height={150} />;
}

export function Bubbles({ className = "" }: { className?: string }) {
  return <Decoration name="bubbles" className={`water-bubbles ${className}`} width={130} height={140} />;
}

export function EdgePipe({ className = "" }: { className?: string }) {
  return <Decoration name="edge-pipe" className={`edge-pipe ${className}`} width={170} height={230} />;
}

export function FooterTap() {
  return <Decoration name="footer-tap" className="footer-tap" width={180} height={200} />;
}
