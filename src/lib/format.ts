import type { Locale } from "./i18n/config";

/** ৳4,80,000 in English, ৳৪,৮০,০০০ in Bangla (lakh grouping in both). */
export function taka(amount: number, lang: Locale) {
  return "৳" + new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-IN").format(amount);
}

/** Plain number in the right digits. */
export function num(value: number, lang: Locale) {
  return new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-IN").format(value);
}

/** Builds a link that keeps the current language, e.g. href("bn", "/farmers") -> "/bn/farmers". */
export function href(lang: Locale, path: string) {
  return `/${lang}${path === "/" ? "" : path}`;
}
