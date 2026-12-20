import Image from "next/image";
import { getDictionary } from "@/lib/i18n";
import { images } from "@/lib/images";
import { categories, farmers, investors, projects } from "@/lib/data/sample";
import { href, taka } from "@/lib/format";
import { HomeSearch } from "@/components/HomeSearch";
import { CategoryCard, FarmerCard, InvestorCard, ProjectCard } from "@/components/cards";
import { ArrowLink, ButtonLink, Chip, Progress, SectionHead } from "@/components/ui";
import { Arrow, Chart, Doc, Lock, Person, Pin, Shield, VerifiedTick } from "@/components/Icons";

export default async function HomePage() {
  const { t, lang } = await getDictionary();
  const h = t.home;
  const featured = projects.slice(0, 3);
  const cat = (group: "livestock" | "crops") => categories.filter((c) => c.group === group);

  return (
    <>
      {/* HERO */}
      <section className="mx-auto flex max-w-7xl flex-wrap items-center gap-12 px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="min-w-0 flex-[1_1_440px] animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-2 text-sm font-semibold text-forest"><Shield />{h.eyebrow}</span>
          <h1 className="mt-5 font-display text-[clamp(38px,5.4vw,68px)] font-extrabold leading-[1.06] tracking-tight text-forest">
            {h.h1a} <span className="text-leaf">{h.h1b}</span>
          </h1>
          <p className={`mt-3.5 text-[clamp(18px,2vw,22px)] font-semibold text-[#3E5A4A] ${lang === "en" ? "font-bangla" : "font-display"}`}>{h.subline}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">{h.support}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={href(lang, "/investors")} size="lg" className="shadow-[0_10px_24px_-10px_rgba(23,77,53,.6)]">{h.findInvestor}<Arrow /></ButtonLink>
            <ButtonLink href={href(lang, "/farmers")} size="lg" variant="gold">{h.findFarmer}<Arrow /></ButtonLink>
          </div>
          <div className="mt-5"><ArrowLink href={href(lang, "/projects")}>{h.explore}</ArrowLink></div>
          <ul className="mt-9 flex flex-wrap gap-5 text-sm font-medium text-body">
            <li className="flex items-center gap-2"><Person className="size-4 text-fresh" />{h.trust1}</li>
            <li className="flex items-center gap-2"><Doc className="size-4 text-fresh" />{h.trust2}</li>
            <li className="flex items-center gap-2"><Chart className="size-4 text-fresh" />{h.trust3}</li>
          </ul>
        </div>

        <div className="relative min-w-0 flex-[1_1_520px] pb-10">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(23,77,53,.55)]">
            <Image src={images.hero} alt="" priority fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" style={{ objectPosition: "55% 50%" }} />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-semibold"><Pin className="size-4 text-forest" />{h.heroCaption}</span>
          </div>
          <div className="lift absolute right-2 top-16 hidden w-64 animate-rise rounded-[20px] bg-white p-4 shadow-[var(--shadow-soft)] sm:block lg:-right-3">
            <div className="flex items-center justify-between"><Chip>{t.status.open}</Chip></div>
            <div className="mt-2.5 font-display font-bold">{h.heroCardTitle}</div>
            <Progress value={68} className="mt-3" />
            <div className="mt-2 flex justify-between text-[13px]"><b>{taka(326400, lang)} {h.raised}</b><span className="text-muted">{taka(480000, lang)}</span></div>
          </div>
          <div className="lift absolute bottom-0 left-0 flex animate-rise items-center gap-3 rounded-[20px] bg-white py-3 pl-3 pr-4 shadow-[var(--shadow-soft)] sm:-left-4">
            <Image src={images.abdul} alt="" width={52} height={52} className="size-13 rounded-2xl object-cover" />
            <div><div className="flex items-center gap-1.5 font-bold">{farmers[0].name[lang]}<VerifiedTick label={t.common.verified} /></div><div className="text-[13px] text-muted">{h.farmerYears}</div></div>
          </div>
          <div className="absolute bottom-1.5 right-5 hidden gap-2.5 sm:flex">
            {(["goat", "ducks"] as const).map((k) => (
              <div key={k} className="relative size-20 overflow-hidden rounded-[22px] border-4 border-white shadow-lg">
                <Image src={images[k]} alt="" fill sizes="80px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK SEARCH */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6"><HomeSearch t={t} lang={lang} /></section>

      {/* TWO SIDES */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <div className="max-w-2xl"><div className="eyebrow">{h.sidesEyebrow}</div><h2 className="mt-2.5 font-display text-[clamp(28px,3.4vw,44px)] font-bold leading-tight tracking-tight text-forest">{h.sidesTitle}</h2></div>
        <div className="mt-10 flex flex-wrap gap-6">
          {[
            { img: images.farmerSoil, chip: h.forFarmers, title: h.farmersTitle, points: h.farmersPoints, cta: h.findInvestor, link: "/investors", dark: false },
            { img: images.harvest, chip: h.forInvestors, title: h.investorsTitle, points: h.investorsPoints, cta: h.findFarmer, link: "/farmers", dark: true },
          ].map((s) => (
            <article key={s.link} className={`lift zoom flex min-w-0 flex-[1_1_420px] flex-col overflow-hidden rounded-[28px] ${s.dark ? "bg-forest text-white" : "border border-line bg-white"}`}>
              <div className="relative h-64 overflow-hidden"><Image src={s.img} alt="" fill sizes="(max-width: 900px) 100vw, 620px" className="object-cover" style={{ objectPosition: "50% 35%" }} /></div>
              <div className="flex flex-1 flex-col gap-3.5 p-7">
                <span className="self-start"><Chip tone={s.dark ? "gold" : "mint"}>{s.chip}</Chip></span>
                <h3 className="font-display text-[26px] font-bold leading-snug">{s.title}</h3>
                <ul className={`flex flex-col gap-2.5 text-base ${s.dark ? "text-mist" : "text-body"}`}>
                  {s.points.map((pt) => <li key={pt} className="flex gap-2.5"><span className={`font-extrabold ${s.dark ? "text-gold" : "text-fresh"}`}>✓</span>{pt}</li>)}
                </ul>
                <ButtonLink href={href(lang, s.link)} variant={s.dark ? "gold" : "primary"} size="lg" className="mt-auto self-start">{s.cta}<Arrow /></ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <SectionHead eyebrow={h.catEyebrow} title={h.catTitle} />
        {(["livestock", "crops"] as const).map((g) => (
          <div key={g}>
            <h3 className="mb-3.5 mt-9 text-lg font-semibold text-body">{g === "livestock" ? h.livestock : h.crops}</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {cat(g).map((c) => <CategoryCard key={c.id} c={c} lang={lang} link={href(lang, `/farmers?cat=${c.id}`)} />)}
            </div>
          </div>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-24 sm:px-6">
        <SectionHead eyebrow={h.howEyebrow} title={h.howTitle} />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-line bg-white p-6">
              <div className={`flex size-12 items-center justify-center rounded-[14px] font-display text-xl font-extrabold ${i === 3 ? "bg-gold text-forest" : "bg-forest text-gold"}`}>{(i + 1).toLocaleString(lang === "bn" ? "bn-BD" : "en")}</div>
              <h3 className="mb-1.5 mt-4 text-[19px] font-bold">{s.title}</h3>
              <p className="leading-relaxed text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <SectionHead eyebrow={h.projectsEyebrow} title={h.projectsTitle} action={<ArrowLink href={href(lang, "/projects")}>{h.exploreAll}</ArrowLink>} />
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProjectCard key={p.id} p={p} t={t} lang={lang} />)}
        </div>
      </section>

      {/* PEOPLE */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <SectionHead eyebrow={h.peopleEyebrow} title={h.peopleTitle} />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FarmerCard f={farmers[0]} t={t} lang={lang} />
          <FarmerCard f={farmers[3]} t={t} lang={lang} />
          <InvestorCard i={investors[0]} t={t} lang={lang} />
          <InvestorCard i={investors[3]} t={t} lang={lang} />
        </div>
      </section>

      {/* TRANSPARENCY */}
      <section id="trust" className="mt-24 bg-forest text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-14 px-4 py-20 sm:px-6">
          <div className="min-w-0 flex-[1_1_420px]">
            <div className="text-sm font-bold uppercase tracking-[.08em] text-gold">{h.trustEyebrow}</div>
            <h2 className="mt-3 font-display text-[clamp(30px,3.4vw,46px)] font-bold leading-tight tracking-tight">{h.trustTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-mist">{h.trustText}</p>
            <ul className="mt-8 flex flex-col gap-4.5">
              {h.pillars.map((p, i) => {
                const Icon = [Shield, Doc, Lock][i];
                return (
                  <li key={p.title} className="flex gap-3.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold"><Icon className="size-5" /></span>
                    <div><div className="text-[17px] font-bold">{p.title}</div><div className="text-[15px] text-mist">{p.text}</div></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="min-w-0 flex-[1_1_460px] rounded-[28px] bg-cream p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,.45)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><div className="text-[13px] text-muted">{h.recordLabel}</div><div className="font-display text-[19px] font-extrabold">{h.recordTitle}</div></div>
              <Chip>{h.recordMonth}</Chip>
            </div>
            <Progress value={60} className="mt-4 h-2.5" />
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[[h.invested, 480000, ""], [h.spentSoFar, 192400, ""], [h.expectedSale, 640000, "text-leaf"]].map(([l, v, c]) => (
                <div key={String(l)} className="rounded-2xl bg-white p-3.5"><div className="text-xs text-muted">{l}</div><div className={`text-[clamp(14px,1.6vw,17px)] font-extrabold ${c}`}>{taka(Number(v), lang)}</div></div>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              {[[h.feed, 121000, 63, "bg-forest"], [h.labour, 53000, 28, "bg-fresh"], [h.medicine, 18400, 10, "bg-gold"]].map(([l, v, w, c]) => (
                <div key={String(l)} className="flex items-center gap-3"><span className="w-20 text-body">{l}</span><div className="h-2 flex-1 rounded-full bg-[#E8E5D6]"><div className={`h-full rounded-full ${c}`} style={{ width: `${w}%` }} /></div><span className="w-20 text-right font-semibold">{taka(Number(v), lang)}</span></div>
              ))}
            </div>
            <ul className="mt-5 flex flex-col gap-3 border-t border-[#E8E5D6] pt-4 text-sm">
              <li className="flex gap-3"><span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-fresh" /><span><b>{lang === "bn" ? "১২ ডিসে" : "12 Dec"}</b> · {h.update1}</span></li>
              <li className="flex gap-3"><span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-gold" /><span><b>{lang === "bn" ? "৩ ডিসে" : "3 Dec"}</b> · {h.update2}</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <div className="flex flex-wrap overflow-hidden rounded-[32px] border border-line bg-white">
          <div className="relative min-h-80 flex-[1_1_380px]"><Image src={images.farmerPortrait} alt="" fill sizes="(max-width: 900px) 100vw, 520px" className="object-cover" /></div>
          <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-center gap-5 p-[clamp(28px,4vw,56px)]">
            <span className="font-display text-6xl leading-none text-gold" aria-hidden>“</span>
            <blockquote className="font-bangla text-[clamp(22px,2.2vw,30px)] font-semibold leading-snug text-forest">আমার কাছে জমি আর অভিজ্ঞতা ছিল, শুধু পুঁজি ছিল না। এখন আমরা দুজন মিলে খামারটা বড় করছি।</blockquote>
            {lang === "en" && <p className="text-[17px] leading-relaxed text-body">“{h.storyQuoteEn}”</p>}
            <div><div className="text-[17px] font-bold">{h.storyWho}</div><div className="text-sm text-muted">{lang === "bn" ? "শেরপুর, বগুড়া" : "Sherpur, Bogura"}</div></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-[32px] bg-gold p-[clamp(32px,5vw,72px)]">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(30px,3.8vw,52px)] font-bold leading-tight tracking-tight text-forest">{h.ctaTitle}</h2>
            {lang === "en" && <p className="mt-3 font-bangla text-xl font-medium">চলুন, একসাথে কিছু গড়ে তুলি।</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={href(lang, "/dashboard/farmer")} size="lg">{h.ctaFarmer}</ButtonLink>
            <ButtonLink href={href(lang, "/dashboard/investor")} size="lg" variant="white">{h.ctaInvestor}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
