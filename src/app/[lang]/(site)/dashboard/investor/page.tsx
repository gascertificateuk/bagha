import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { investorDash as iv } from "@/lib/data/dashboard";
import { farmerById } from "@/lib/data/sample";
import { publicArea } from "@/lib/data/geo";
import { images } from "@/lib/images";
import { href, taka } from "@/lib/format";
import { ButtonLink, Chip, Progress } from "@/components/ui";
import { DashSidebar } from "@/components/DashSidebar";
import { Arrow, Doc } from "@/components/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.dash.investedNow, robots: { index: false } };
}

const short = (n: number, lang: "en" | "bn") =>
  new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-IN", { maximumFractionDigits: 1 }).format(n / 1000) + (lang === "bn" ? " হা." : "k");

export default async function InvestorDashboard() {
  const { t, lang } = await getDictionary();
  const d = t.dash;
  const anchors = ["#top", "#partnerships", "#money", "#documents", "#activity", "#top"];
  const menu = d.menuInvestor.map((label, i) => ({ label, href: anchors[i], active: i === 0, badge: i === 4 ? 3 : undefined }));
  const stats = [
    { label: d.investedNow, value: taka(iv.invested, lang), note: iv.investedNote[lang], look: "bg-forest text-white", noteLook: "text-mist" },
    { label: d.expectedBack, value: taka(iv.expected, lang), note: iv.expectedNote[lang], look: "bg-white border border-line", noteLook: "text-muted" },
    { label: d.profitSoFar, value: `+ ${taka(iv.profit, lang)}`, note: iv.profitNote[lang], look: "bg-white border border-line", noteLook: "text-muted" },
    { label: d.needsAttention, value: String(new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en").format(iv.attention)), note: iv.attentionNote[lang], look: "bg-wheat text-wheat-ink", noteLook: "text-wheat-ink" },
  ];
  const max = Math.max(...iv.spending.map((s) => s.amount));
  const spent = iv.spending.filter((s) => !s.planned).reduce((a, s) => a + s.amount, 0);

  return (
    <div id="top" className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[240px_1fr]">
      <DashSidebar items={menu} footer={<ButtonLink href={href(lang, "/farmers")} variant="gold" className="w-full">{t.nav.findFarmers}</ButtonLink>} />
      <div className="flex min-w-0 flex-col gap-6">
        <header>
          <h1 className="font-display text-[clamp(26px,3.4vw,38px)] font-extrabold text-forest">{d.investorHello}</h1>
          <p className="text-body">{d.investorSub}</p>
        </header>

        <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className={`rounded-3xl p-5 ${s.look}`}>
              <dt className="text-sm font-semibold opacity-80">{s.label}</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold sm:text-[28px]">{s.value}</dd>
              <dd className={`text-[13px] ${s.noteLook}`}>{s.note}</dd>
            </div>
          ))}
        </dl>

        <section id="partnerships">
          <h2 className="font-display text-xl font-bold">{d.activePartnerships}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {iv.partnerships.map((p) => {
              const f = farmerById(p.farmerId)!;
              const link = p.projectId ? href(lang, `/projects/${p.projectId}`) : href(lang, `/farmers/${f.id}`);
              return (
                <Link key={p.title.en} href={link} className="lift flex gap-4 rounded-3xl border border-line bg-white p-4 text-ink no-underline">
                  <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl"><Image src={images[p.image]} alt="" fill sizes="96px" className="object-cover" /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2"><h3 className="font-bold leading-snug">{p.title[lang]}</h3><Chip tone="gold">{t.status.inProgress}</Chip></div>
                    <p className="mt-1 text-[13px] text-muted">{f.name[lang]} · {publicArea(f.location, lang)} · {d.yourShare} <strong className="text-forest">{taka(p.share, lang)}</strong></p>
                    <Progress value={p.progress} className="mt-3" />
                    <p className="mt-1.5 flex items-center justify-between text-[13px] text-body">{p.note[lang]}<Arrow className="size-4 text-leaf" /></p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[1fr_360px]">
          <section id="money" className="rounded-[28px] border border-line bg-white p-6">
            <h2 className="font-display text-xl font-bold">{d.spendingByMonth}</h2>
            <p className="text-sm text-muted">{taka(iv.planned, lang)} · {taka(spent, lang)} {lang === "en" ? d.spent.toLowerCase() : d.spent}</p>
            <div className="mt-3 flex gap-4 text-xs text-body" aria-hidden>
              <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-forest" />{d.spent}</span>
              <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm border-2 border-dashed border-fresh" />{d.planned}</span>
            </div>
            {/* Simple bar chart: one bar per month. Hover or tap a bar for the exact amount. */}
            <div className="mt-4 flex h-52 items-end gap-3 border-b border-line" aria-hidden>
              {iv.spending.map((s) => (
                <div key={s.month.en} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                  <span className={`mb-1 text-xs font-semibold ${s.planned ? "text-muted" : "text-ink"}`}>{short(s.amount, lang)}</span>
                  <div
                    className={`w-full max-w-14 rounded-t-[4px] transition group-hover:opacity-80 ${s.planned ? "border-2 border-b-0 border-dashed border-fresh bg-mint/60" : "bg-forest"}`}
                    style={{ height: `${(s.amount / max) * 80}%` }}
                  />
                  <span className="pointer-events-none absolute -top-2 z-10 hidden -translate-y-full whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs text-white group-hover:block">{s.month[lang]}: {taka(s.amount, lang)}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-3 text-center text-xs text-muted" aria-hidden>{iv.spending.map((s) => <span key={s.month.en} className="flex-1">{s.month[lang]}</span>)}</div>
            <table className="sr-only"><caption>{d.spendingByMonth}</caption><tbody>{iv.spending.map((s) => <tr key={s.month.en}><th>{s.month[lang]}</th><td>{taka(s.amount, lang)}{s.planned ? " (planned)" : ""}</td></tr>)}</tbody></table>
          </section>

          <section id="activity" className="rounded-[28px] border border-line bg-white p-6">
            <h2 className="font-display text-xl font-bold">{d.latestActivity}</h2>
            <ol className="mt-4 flex flex-col gap-4">
              {iv.activity.map((a) => (
                <li key={a.text.en} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-fresh" />
                  <span><strong className="text-forest">{a.when[lang]}</strong> · {a.text[lang]}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[1fr_360px]">
          <section className="rounded-[28px] border border-line bg-white p-6">
            <h2 className="font-display text-xl font-bold">{d.completedPL}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-[15px]">
                <thead className="text-[13px] text-muted"><tr><th className="py-2 font-semibold">{t.profile.project}</th><th className="py-2 text-right font-semibold">{d.youPutIn}</th><th className="py-2 text-right font-semibold">{d.salesTotal}</th><th className="py-2 text-right font-semibold">{d.yourProfit}</th></tr></thead>
                <tbody>
                  {iv.completed.map((c) => (
                    <tr key={c.title.en} className="border-t border-[#F0EDE0]">
                      <td className="py-3 font-semibold">{c.title[lang]}</td>
                      <td className="py-3 text-right tabular-nums">{taka(c.putIn, lang)}</td>
                      <td className="py-3 text-right tabular-nums">{taka(c.sales, lang)}</td>
                      <td className="py-3 text-right font-bold text-forest tabular-nums">+ {taka(c.profit, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section id="documents" className="rounded-[28px] border border-line bg-white p-6">
            <h2 className="font-display text-xl font-bold">{d.documents}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {iv.documents.map((doc) => (
                <li key={doc.en} className="flex items-center gap-3 rounded-2xl bg-cream p-3 text-sm font-semibold"><Doc className="size-5 shrink-0 text-leaf" /><span className="flex-1">{doc[lang]}</span><span className="text-xs font-bold text-leaf">PDF</span></li>
              ))}
            </ul>
          </section>
        </div>
        <p className="text-center text-xs text-muted">{t.common.sampleData}</p>
      </div>
    </div>
  );
}
