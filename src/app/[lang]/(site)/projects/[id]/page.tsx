import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { images } from "@/lib/images";
import { categoryById, farmerById, projectById, projects } from "@/lib/data/sample";
import { publicArea } from "@/lib/data/geo";
import { href, num, taka } from "@/lib/format";
import { Avatar, ButtonLink, Chip, Progress } from "@/components/ui";
import { Chat, Lock, Pin, Shield, VerifiedTick } from "@/components/Icons";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { lang } = await getDictionary();
  const p = projectById(id);
  return { title: p ? p.title[lang] : undefined };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[id]">) {
  const { id } = await params;
  const p = projectById(id);
  if (!p) notFound();
  const { t, lang } = await getDictionary();
  const pt = t.project;
  const farmer = farmerById(p.farmerId)!;
  const cat = categoryById(p.category);
  const pct = Math.round((p.raised / p.need) * 100);
  const total = p.budget.reduce((s, b) => s + b.amount, 0);

  return (
    <article className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href={href(lang, "/")} className="text-leaf">{pt.breadcrumbHome}</Link> <span aria-hidden>›</span>{" "}
        <Link href={href(lang, "/projects")} className="text-leaf">{t.nav.projects}</Link> <span aria-hidden>›</span>{" "}
        <span>{cat.name[lang]}</span>
      </nav>

      <header className="mt-5 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
        <div className="animate-rise">
          <div className="flex flex-wrap gap-2"><Chip>{cat.name[lang]}</Chip><Chip tone={p.status === "open" ? "gold" : "wheat"}>{t.status[p.status]}</Chip></div>
          <h1 className="mt-4 font-display text-[clamp(30px,4.2vw,52px)] font-extrabold leading-[1.08] tracking-tight text-forest">{p.title[lang]}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-body">
            <span className="flex items-center gap-1.5"><Pin />{publicArea(p.location, lang)}</span>
            <span>{pt.starts}: {p.starts[lang]}</span>
            <span>{num(p.months, lang)} {t.common.months}</span>
          </p>
        </div>
      </header>

      <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[28px] sm:aspect-[21/9]">
        <Image src={images[p.image]} alt={p.title[lang]} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" style={{ objectPosition: p.imagePosition }} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex min-w-0 flex-col gap-12">
          <section>
            <h2 className="font-display text-2xl font-bold text-forest">{pt.about}</h2>
            {p.about.map((para, i) => <p key={i} className="mt-4 text-[17px] leading-relaxed text-body">{para[lang]}</p>)}
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-forest">{pt.moneyGoes}</h2>
            <div className="mt-5 overflow-x-auto rounded-3xl border border-line bg-white">
              <table className="w-full text-left text-[15px] sm:min-w-[460px]">
                <thead className="bg-sand text-[13px] text-muted">
                  <tr><th className="px-5 py-3 font-semibold">{pt.item}</th><th className="px-5 py-3 text-right font-semibold">{pt.amount}</th><th className="hidden w-40 px-5 py-3 font-semibold sm:table-cell">{pt.share}</th></tr>
                </thead>
                <tbody>
                  {p.budget.map((b) => {
                    const share = Math.round((b.amount / total) * 100);
                    return (
                      <tr key={b.item.en} className="border-t border-[#F0EDE0]">
                        <td className="px-5 py-3.5">{b.item[lang]}</td>
                        <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{taka(b.amount, lang)}</td>
                        <td className="hidden px-5 py-3.5 sm:table-cell"><div className="flex items-center gap-2"><div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EFEDE2]"><div className="h-full rounded-full bg-fresh" style={{ width: `${share}%` }} /></div><span className="w-9 text-right text-xs text-muted">{num(share, lang)}%</span></div></td>
                      </tr>
                    );
                  })}
                  <tr className="border-t-2 border-line bg-cream font-bold"><td className="px-5 py-3.5">{pt.total}</td><td className="px-5 py-3.5 text-right text-forest tabular-nums">{taka(total, lang)}</td><td className="hidden sm:table-cell" /></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-forest">{pt.plan}</h2>
            <ol className="mt-6 flex flex-col gap-0">
              {p.plan.map((step, i) => (
                <li key={i} className="relative flex gap-4 pb-7 last:pb-0">
                  {i < p.plan.length - 1 && <span aria-hidden className="absolute left-[19px] top-10 h-[calc(100%-40px)] w-0.5 bg-mist" />}
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest font-display font-bold text-white">{num(i + 1, lang)}</span>
                  <div className="pt-1.5"><div className="font-bold">{step.when[lang]}</div><p className="mt-1 text-body">{step.text[lang]}</p></div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-forest">{pt.risks}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {p.risks.map((r) => (
                <div key={r.title.en} className="rounded-3xl border border-line bg-white p-5">
                  <div className="flex items-center gap-2 font-bold"><Shield className="size-5 text-fresh" />{r.title[lang]}</div>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{r.text[lang]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Money summary stays in view while reading on a computer */}
        <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[28px] border border-line bg-white p-6 shadow-[var(--shadow-float)]">
            <div className="text-sm text-muted">{t.common.investmentNeeded}</div>
            <div className="font-display text-4xl font-extrabold text-forest">{taka(p.need, lang)}</div>
            <Progress value={pct} className="mt-4" />
            <div className="mt-2 flex justify-between text-sm"><span><strong>{num(pct, lang)}%</strong> {pt.found}</span><span>{num(p.partners, lang)} {pt.partners}</span></div>
            <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-cream p-4 text-sm">
              <div><dt className="text-muted">{pt.smallestShare}</dt><dd className="font-bold">{taka(p.minShare, lang)}</dd></div>
              <div><dt className="text-muted">{t.common.duration}</dt><dd className="font-bold">{num(p.months, lang)} {t.common.months}</dd></div>
              <div className="col-span-2"><dt className="text-muted">{pt.profitSplit}</dt><dd className="font-bold">{p.split[lang]}</dd></div>
              <div className="col-span-2"><dt className="text-muted">{pt.expectedSale}</dt><dd className="font-bold text-forest">{taka(p.expectedSale, lang)}</dd></div>
            </dl>
            <p className="mt-2 text-xs leading-relaxed text-muted">{pt.estimateNote}</p>
            <div className="mt-5 flex flex-col gap-2.5">
              <ButtonLink href={href(lang, "/dashboard/investor")} size="lg">{pt.partner}</ButtonLink>
              <ButtonLink href={href(lang, "/dashboard/investor")} variant="outline"><Chat className="size-4" />{pt.messageFirst}</ButtonLink>
            </div>
          </div>

          <div className="rounded-3xl bg-forest p-5 text-white">
            <div className="flex items-center gap-2 font-bold"><Lock className="size-4 text-gold" />{pt.beforeMoney}</div>
            <p className="mt-2 text-sm leading-relaxed text-mist">{pt.beforeMoneyText}</p>
          </div>

          <Link href={href(lang, `/farmers/${farmer.id}`)} className="lift flex items-center gap-3.5 rounded-3xl border border-line bg-white p-4 text-ink no-underline">
            <Avatar photo={farmer.photo} initials={farmer.initials} alt="" size={56} />
            <div>
              <div className="text-xs text-muted">{pt.runBy}</div>
              <div className="flex items-center gap-1.5 font-bold">{farmer.name[lang]}<VerifiedTick label={t.common.verified} /></div>
              <div className="text-[13px] text-muted">{num(farmer.years, lang)} {t.common.years} · {publicArea(farmer.location, lang)}</div>
            </div>
          </Link>
        </aside>
      </div>
    </article>
  );
}
