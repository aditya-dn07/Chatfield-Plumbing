import { ContactIcon, QuoteIcon } from "@/components/visuals/icons";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface LinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function ButtonLink({ href, children, className = "", variant = "primary" }: LinkProps & { variant?: "primary" | "secondary" }) {
  const classes = `button button--${variant} ${className}`;
  const icon = href.startsWith("tel:") ? <ContactIcon name="phone"/> : typeof children === "string" && /quote/i.test(children) ? <QuoteIcon/> : null;
  const content = <>{icon}{children}</>;
  if (href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) return <a href={href} className={classes}>{content}</a>;
  return <Link href={href} prefetch={false} className={classes}>{content}</Link>;
}

export function TextLink({ href, children, className = "" }: LinkProps) {
  return <Link href={href} prefetch={false} className={`button button--secondary text-link ${className}`}>{children}</Link>;
}

export function Button({ children, variant = "primary", loading = false, loadingLabel = "Sending…", className = "", disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary"; loading?: boolean; loadingLabel?: string }) {
  return <button {...props} disabled={disabled || loading} aria-busy={loading || undefined} className={`button button--${variant} ${className}`}>{loading ? loadingLabel : children}</button>;
}
