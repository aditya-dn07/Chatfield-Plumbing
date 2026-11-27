import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, heading, className = "", icon }: { eyebrow: string; heading: string; className?: string; icon?: ReactNode }) {
  return <div className={`section-heading ${className}`}><p className="eyebrow">{icon}{eyebrow}</p><h2>{heading}</h2></div>;
}
