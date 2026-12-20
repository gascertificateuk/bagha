import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import en from "./en";
import bn from "./bn";
import { hasLocale, type Locale } from "./config";

const dictionaries = { en, bn };

/** Current language, read from the URL (/bn/... or /en/...). Server only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** All text for the current language. Server only. */
export async function getDictionary() {
  const locale = await getLocale();
  return { t: dictionaries[locale], lang: locale };
}
