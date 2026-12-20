import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import { MobileMenu } from "./MobileMenu";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/format";

export function Header({ t, lang }: { t: Dictionary; lang: Locale }) {
  const items = [
    { href: href(lang, "/projects"), label: t.nav.projects },
    { href: href(lang, "/farmers"), label: t.nav.findFarmers },
    { href: href(lang, "/investors"), label: t.nav.findInvestors },
    { href: href(lang, "/#how"), label: t.nav.howItWorks },
    { href: href(lang, "/dashboard/farmer"), label: t.nav.dashboard },
  ];
  return (
    <header className="sticky top-0 z-20 border-b border-[#E8E5D6] bg-cream/90 backdrop-blur">
      <div className="relative mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 sm:px-6">
        <Logo href={href(lang, "/")} tagline={t.nav.tagline} />
        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          {items.slice(0, 4).map((i) => (
            <Link key={i.href} href={i.href} className="rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-ink no-underline hover:bg-white">{i.label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2.5">
          <Suspense fallback={<div className="h-11 w-28 rounded-full bg-[#EFEDE2]" />}>
            <LangSwitch lang={lang} label={t.nav.language} />
          </Suspense>
          <Link href={href(lang, "/dashboard/farmer")} className="hidden px-3 py-2.5 text-[15px] font-semibold text-forest no-underline sm:inline">{t.nav.signIn}</Link>
          <Link href={href(lang, "/dashboard/farmer")} className="hidden min-h-11 items-center rounded-xl bg-forest px-5 text-[15px] font-semibold text-white no-underline hover:bg-forest-dark md:inline-flex">{t.nav.join}</Link>
          <MobileMenu items={items} labels={{ menu: t.nav.menu, close: t.nav.close }} />
        </div>
      </div>
    </header>
  );
}
