import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface LinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function ButtonLink({ href, children, className = "", variant = "primary" }: LinkProps & { variant?: "primary" | "secondary" }) {
  return <Link href={href} className={`button button--${variant} ${className}`}>{children}</Link>;
}

export function TextLink({ href, children, className = "" }: LinkProps) {
  return <Link href={href} className={`button button--secondary text-link ${className}`}>{children}</Link>;
}

export function Button({ children, variant = "primary", loading = false, loadingLabel = "Sending…", className = "", disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary"; loading?: boolean; loadingLabel?: string }) {
  return <button {...props} disabled={disabled || loading} aria-busy={loading || undefined} className={`button button--${variant} ${className}`}>{loading ? loadingLabel : children}</button>;
}
