import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import { images } from "@/lib/images";
import { categoryById, farmerById, type Category, type Farmer, type Investor, type Project } from "@/lib/data/sample";
import { publicArea } from "@/lib/data/geo";
import { href, num, taka } from "@/lib/format";
import { Avatar, ButtonLink, Chip, Progress } from "./ui";
import { Pin, VerifiedTick } from "./Icons";

export function CategoryCard({ c, lang, link }: { c: Category; lang: Locale; link: string }) {
  return (
    <Link href={link} className="lift zoom overflow-hidden rounded-[22px] border border-line bg-white text-ink no-underline">
      <div className={`relative aspect-[4/3] overflow-hidden ${c.tint}`}>
        {c.image ? (
          <Image src={images[c.image]} alt="" fill sizes="(max-width: 640px) 50vw, 220px" className="object-cover" />
        ) : (
          // No photo yet for this category: a calm tinted tile with the name, never a random stock photo.
          <span className="flex h-full items-center justify-center px-3 text-center font-bangla text-lg font-semibold text-forest/70">{c.name.bn}</span>
        )}
      </div>
      <div className="px-4 py-3.5">
        <div className="font-bold">{c.name[lang]}</div>
        {lang === "en" && <div className="font-bangla text-sm text-muted">{c.name.bn}</div>}
      </div>
    </Link>
  );
}

export function ProjectCard({ p, t, lang }: { p: Project; t: Dictionary; lang: Locale }) {
  const farmer = farmerById(p.farmerId)!;
  const cat = categoryById(p.category);
  const pct = Math.round((p.raised / p.need) * 100);
  const tone = p.status === "open" ? "white" : p.status === "inProgress" ? "gold" : "forest";
  return (
    <article className="lift zoom flex flex-col overflow-hidden rounded-[26px] border border-line bg-white">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={images[p.image]} alt={p.title[lang]} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" style={{ objectPosition: p.imagePosition }} />
        <span className="absolute left-3.5 top-3.5"><Chip tone={tone}>{t.status[p.status]}</Chip></span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="text-[13px] font-semibold text-leaf">{lang === "en" ? (cat.group === "livestock" ? "Livestock" : "Crops") : cat.group === "livestock" ? "পশুপালন" : "ফসল"} · {cat.name[lang]}</div>
        <h3 className="-mt-1 font-display text-xl font-bold leading-snug">{p.title[lang]}</h3>
        <div className="flex items-center gap-1.5 text-sm text-muted"><Pin />{publicArea(p.location, lang)}</div>
        <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-cream p-3.5">
          <div><div className="text-xs text-muted">{t.common.investmentNeeded}</div><div className="text-lg font-extrabold text-forest">{taka(p.need, lang)}</div></div>
          <div><div className="text-xs text-muted">{t.common.duration}</div><div className="text-lg font-bold">{num(p.months, lang)} {t.common.months}</div></div>
        </div>
        <div><Progress value={p.status === "open" ? pct : 40} /><div className="mt-1.5 text-[13px] text-body">{p.progressNote[lang]}</div></div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F0EDE0] pt-3">
          <Link href={href(lang, `/farmers/${farmer.id}`)} className="flex min-w-0 items-center gap-2.5 text-ink no-underline">
            <Avatar photo={farmer.photo} initials={farmer.initials} alt="" size={40} />
            <div className="min-w-0"><div className="truncate text-sm font-semibold">{farmer.name[lang]}</div><div className="text-xs font-semibold text-leaf">✓ {t.common.verifiedFarmer}</div></div>
          </Link>
          <ButtonLink href={href(lang, `/projects/${p.id}`)} className="shrink-0">{t.common.viewDetails}</ButtonLink>
        </div>
      </div>
    </article>
  );
}

function PersonShell({ children }: { children: React.ReactNode }) {
  return <article className="lift flex flex-col gap-3.5 rounded-3xl border border-line bg-white p-5">{children}</article>;
}

export function FarmerCard({ f, t, lang }: { f: Farmer; t: Dictionary; lang: Locale }) {
  return (
    <PersonShell>
      <div className="flex items-center gap-3.5">
        <Avatar photo={f.photo} initials={f.initials} alt={f.name[lang]} />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[17px] font-bold">{f.name[lang]}<VerifiedTick label={t.common.verified} /></div>
          <div className="text-[13px] text-muted">{publicArea(f.location, lang)}</div>
          <span className="mt-1.5 inline-block"><Chip>{t.common.farmer}</Chip></span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream p-3">
        <div><div className="text-xs text-muted">{t.common.experience}</div><div className="font-bold">{num(f.years, lang)} {t.common.years}</div></div>
        <div><div className="text-xs text-muted">{t.discover.needs}</div><div className="font-bold text-forest">{taka(f.need, lang)}</div></div>
      </div>
      <p className="m-0 text-sm leading-relaxed text-body">{f.intro[lang]}</p>
      <div className="flex flex-wrap gap-1.5">
        {f.categories.map((c) => <span key={c} className="rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-forest">{categoryById(c).name[lang]}</span>)}
        {f.facilities.map((i) => <span key={i} className="rounded-full bg-sand px-2.5 py-1 text-xs font-semibold text-[#3E5A4A]">{t.discover.facilityOptions[i]}</span>)}
      </div>
      <div className="mt-auto flex gap-2.5">
        <ButtonLink href={href(lang, `/farmers/${f.id}`)} variant="outline" className="flex-1">{t.common.viewProfile}</ButtonLink>
        <ButtonLink href={href(lang, `/farmers/${f.id}`)} className="flex-1">{t.common.connect}</ButtonLink>
      </div>
    </PersonShell>
  );
}

export function InvestorCard({ i, t, lang }: { i: Investor; t: Dictionary; lang: Locale }) {
  const range = `${taka(i.budgetMin, lang)}–${taka(i.budgetMax, lang).replace("৳", "")}`;
  return (
    <PersonShell>
      <div className="flex items-center gap-3.5">
        <Avatar initials={i.initials} alt={i.name[lang]} tone="wheat" />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[17px] font-bold">{i.name[lang]}<VerifiedTick label={t.common.verified} /></div>
          <div className="text-[13px] text-muted">{i.home[lang]}</div>
          <span className="mt-1.5 inline-block"><Chip tone="wheat">{t.common.investor}</Chip></span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream p-3">
        <div><div className="text-xs text-muted">{t.common.budget}</div><div className="font-bold text-forest">{range}</div></div>
        <div><div className="text-xs text-muted">{t.common.duration}</div><div className="font-bold">{i.months[lang]}</div></div>
      </div>
      <p className="m-0 text-sm leading-relaxed text-body">{i.intro[lang]}</p>
      <div className="flex flex-wrap gap-1.5">
        {i.categories.map((c) => <span key={c} className="rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-forest">{categoryById(c).name[lang]}</span>)}
        <span className="rounded-full bg-sand px-2.5 py-1 text-xs font-semibold text-[#3E5A4A]">{i.partnerships ? `${num(i.partnerships, lang)} ${t.discover.partnerships}` : t.discover.newInvestor}</span>
      </div>
      <div className="mt-auto flex gap-2.5">
        <ButtonLink href={href(lang, "/investors")} variant="outline" className="flex-1">{t.common.viewProfile}</ButtonLink>
        <ButtonLink href={href(lang, "/investors")} className="flex-1">{t.common.connect}</ButtonLink>
      </div>
    </PersonShell>
  );
}
