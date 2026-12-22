import { Printer } from "lucide-react";
import { brandName } from "../lib/business";

export function SiteBrand({ href, tagline }: { href: string; tagline: string }) {
  return (
    <a className="brand" href={href}>
      <span className="brand-mark"><Printer size={24} aria-hidden="true" /></span>
      <span>{brandName}<small>{tagline}</small></span>
    </a>
  );
}
