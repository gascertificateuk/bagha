"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";

/** EN | বাংলা switch. Keeps you on the same page and only swaps the language part of the address. */
export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() || `/${lang}`;
  const query = useSearchParams()?.toString();
  const to = (target: Locale) => {
    const rest = pathname.replace(/^\/(bn|en)(?=\/|$)/, "");
    return `/${target}${rest}${query ? `?${query}` : ""}`;
  };
  const pill = (active: boolean) =>
    `inline-flex min-h-9 items-center rounded-full px-3.5 text-sm font-semibold no-underline ${active ? "bg-forest text-white" : "text-ink hover:bg-white"}`;
  return (
    <div role="group" aria-label={label} className="flex rounded-full bg-[#EFEDE2] p-1">
      <Link href={to("en")} prefetch={false} hrefLang="en" className={pill(lang === "en")} aria-current={lang === "en" ? "true" : undefined}>EN</Link>
      <Link href={to("bn")} prefetch={false} hrefLang="bn" className={`${pill(lang === "bn")} font-bangla`} aria-current={lang === "bn" ? "true" : undefined}>বাংলা</Link>
    </div>
  );
}
