import { Suspense } from "react";
import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { PageIntro } from "@/components/ui";
import { Discover } from "@/components/Discover";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.discover.farmersTitle };
}

export default async function Page() {
  const { t, lang } = await getDictionary();
  return (
    <>
      <PageIntro eyebrow={t.discover.farmersEyebrow} title={t.discover.farmersTitle} text={t.discover.farmersText} />
      {/* The filters read the address bar, so they load in the browser. */}
      <Suspense fallback={<div className="mx-auto h-96 max-w-7xl animate-pulse rounded-[28px] bg-white/70 px-4" />}>
        <Discover mode="farmers" t={t} lang={lang} />
      </Suspense>
    </>
  );
}
