"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, Close } from "./Icons";

type Item = { href: string; label: string };

/** Phone menu: one large button opens a full list of big, easy-to-tap links. */
export function MobileMenu({ items, labels }: { items: Item[]; labels: { menu: string; close: string } }) {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes by itself after moving to another page.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpenOn(open ? null : pathname)} aria-expanded={open} aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.menu} className="flex size-11 items-center justify-center rounded-xl bg-forest text-white">
        {open ? <Close /> : <MenuIcon />}
      </button>
      {open && (
        <nav id="mobile-menu" className="absolute inset-x-0 top-full z-30 border-b border-line bg-cream px-4 pb-6 pt-2 shadow-lg">
          <ul className="flex flex-col gap-1">
            {items.map((i) => (
              <li key={i.href}><Link href={i.href} onClick={() => setOpenOn(null)} className="flex min-h-13 items-center rounded-xl px-4 text-lg font-semibold text-ink no-underline hover:bg-white">{i.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
