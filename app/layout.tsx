import type { Metadata } from "next";
import "./globals.css";
import { business } from "../lib/business";

export const metadata: Metadata = {
  title: business.ready ? business.name : "Sheridan Printer Repair",
  robots: business.ready ? { index: true, follow: true } : { index: false, follow: false },
  ...(business.ready && { metadataBase: new URL(business.url) }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-US"><body>{children}</body></html>;
}
