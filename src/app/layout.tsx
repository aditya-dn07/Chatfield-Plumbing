import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { readEnvironment } from "@/lib/env";
import "./globals.css";

const environment = readEnvironment();
const manrope = localFont({ src: "./fonts/manrope-latin-variable.woff2", variable: "--font-manrope", display: "swap", weight: "400 800", fallback: ["Arial", "sans-serif"], adjustFontFallback: "Arial" });

export const metadata: Metadata = {
  metadataBase: new URL(environment.siteUrl),
  title: "Chatfield Plumbing & Gas",
  description: "Plumbing, drainage and gasfitting in the Wellington region.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-NZ" className={manrope.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
