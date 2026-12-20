// Shared by server and client code.
export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "bn";
export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A piece of text in both languages. */
export type L = { en: string; bn: string };
export const pick = (text: L, lang: Locale) => text[lang];
