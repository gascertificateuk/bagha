import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import { getDictionary } from "@/lib/i18n";
import { locales } from "@/lib/i18n/config";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-jakarta", display: "swap" });
const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind", display: "swap" });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    title: { default: t.meta.title, template: `%s · Bagha` },
    description: t.meta.description,
    alternates: { languages: { bn: "/bn", en: "/en" } },
  };
}

export const viewport: Viewport = { themeColor: "#174D35", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang } = await getDictionary();
  return (
    <html lang={lang} className={`${inter.variable} ${jakarta.variable} ${hind.variable}`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
