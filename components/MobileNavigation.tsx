"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";
import Link from "next/link";

export function MobileNavigation({ links, quoteLabel }: { links: readonly (readonly [string, string])[]; quoteLabel: string }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details className="mobile-menu" ref={menu} onKeyDown={event => {
      if (event.key === "Escape" && menu.current?.open) {
        closeMenu();
        menu.current.querySelector("summary")?.focus();
      }
    }}>
      <summary aria-label="Toggle navigation"><Menu size={24} aria-hidden="true" /></summary>
      <nav aria-label="Mobile navigation">
        {links.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a href="#request" onClick={closeMenu}>{quoteLabel}</a>
        <Link href="/privacy-policy" onClick={closeMenu}>Privacy Policy</Link>
        <Link href="/terms" onClick={closeMenu}>Terms and Conditions</Link>
      </nav>
    </details>
  );
}
