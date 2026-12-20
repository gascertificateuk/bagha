import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/format";

export function Footer({ t, lang }: { t: Dictionary; lang: Locale }) {
  const link = "text-mist no-underline hover:text-white";
  return (
    <footer className="mt-auto bg-forest-dark text-mist">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-10 px-4 pb-8 pt-14 sm:px-6">
        <div className="max-w-xs">
          <div className="font-display text-2xl font-extrabold text-white">Bagha <span className="font-bangla font-semibold text-gold">বাঘা</span></div>
          <p className="mt-2.5 text-[15px] leading-relaxed">{t.footer.about}</p>
        </div>
        <div className="flex flex-wrap gap-14 text-[15px]">
          <div className="flex flex-col gap-2.5"><b className="text-white">{t.footer.platform}</b>
            <Link className={link} href={href(lang, "/projects")}>{t.nav.projects}</Link>
            <Link className={link} href={href(lang, "/farmers")}>{t.nav.findFarmers}</Link>
            <Link className={link} href={href(lang, "/investors")}>{t.nav.findInvestors}</Link>
          </div>
          <div className="flex flex-col gap-2.5"><b className="text-white">{t.footer.trust}</b>
            <Link className={link} href={href(lang, "/#how")}>{t.footer.howWeVerify}</Link>
            <Link className={link} href={href(lang, "/#how")}>{t.footer.agreements}</Link>
            <Link className={link} href={href(lang, "/#trust")}>{t.footer.privacy}</Link>
          </div>
          <div className="flex flex-col gap-2.5"><b className="text-white">{t.footer.help}</b>
            <Link className={link} href={href(lang, "/#how")}>{t.footer.helpCentre}</Link>
            <a className={link} href="mailto:hello@example.com">{t.footer.contact}</a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 border-t border-white/10 px-4 pb-7 pt-4 text-[13px] sm:px-6">
        <span>© 2026 Bagha</span><span>{t.footer.photos}</span>
      </div>
    </footer>
  );
}
