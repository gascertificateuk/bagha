import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDictionary } from "@/lib/i18n";

export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const { t, lang } = await getDictionary();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-gold focus:px-4 focus:py-3">Skip to content</a>
      <Header t={t} lang={lang} />
      <main id="main" className="flex-1">{children}</main>
      <Footer t={t} lang={lang} />
    </>
  );
}
