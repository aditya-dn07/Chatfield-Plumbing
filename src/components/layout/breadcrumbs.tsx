import Link from "next/link";
import type { ContentLink } from "@/lib/content/types";

export function Breadcrumbs({ items }: { items: ContentLink[] }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><ol>{items.map((item, index) => <li key={`${item.href}-${index}`}>{index === items.length - 1 ? <span aria-current="page">{item.label}</span> : <Link href={item.href}>{item.label}</Link>}</li>)}</ol></nav>;
}
