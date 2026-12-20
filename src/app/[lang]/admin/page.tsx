import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getDictionary } from "@/lib/i18n";
import { adminDash as ad } from "@/lib/data/dashboard";
import { href, num } from "@/lib/format";
import { divisions } from "@/lib/data/geo";
import { LogoMark } from "@/components/Logo";
import { LangSwitch } from "@/components/LangSwitch";
import { Chip } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.dash.adminTitle, robots: { index: false } };
}

// Admin: a calm, dense control room. Dark sidebar so staff never confuse it with the public site.
export default async function AdminPage() {
  const { t, lang } = await getDictionary();
  const d = t.dash;
  const total = ad.byType.reduce((s, x) => s + x.value, 0);
  const max = Math.max(...ad.byType.map((x) => x.value));
  const tag = { rust: "bg-blush text-rust", wheat: "bg-wheat text-wheat-ink", mint: "bg-mint text-forest" };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F3EC] lg:flex-row">
      <aside className="bg-forest-dark text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
        <div className="flex items-center justify-between gap-2 px-5 py-5">
          <Link href={href(lang, "/")} className="flex items-center gap-2.5 text-white no-underline">
            <LogoMark className="size-9" />
            <span className="font-display text-xl font-extrabold">Bagha</span>
            <span className="rounded-md bg-gold px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-ink">ADMIN</span>
          </Link>
        </div>
        <nav aria-label="Admin">
          <ul className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
            {ad.menu.map((m, i) => (
              <li key={m.label.en} className="shrink-0">
                <span aria-current={i === 0 ? "page" : undefined} className={`flex min-h-11 items-center justify-between gap-3 rounded-xl px-4 text-[15px] font-semibold ${i === 0 ? "bg-white/12 text-white" : "text-mist"}`}>
                  {m.label[lang]}
                  {m.badge && <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-ink">{num(m.badge, lang)}</span>}
                </span>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-forest">{d.adminTitle}</h1>
            <p className="text-sm text-muted">{ad.date[lang]}</p>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-body">{t.discover.location}
              <select className="field !min-h-10 !w-auto">
                <option>{t.discover.allBangladesh}</option>
                {divisions.map((v) => <option key={v.id}>{v.name[lang]}</option>)}
              </select>
            </label>
            <Suspense><LangSwitch lang={lang} label={t.nav.language} /></Suspense>
          </div>
        </header>

        <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {ad.stats.map((s) => (
            <div key={s.label.en} className={`rounded-2xl border p-4 ${s.warn ? "border-[#F2C9BD] bg-blush" : "border-line bg-white"}`}>
              <dt className="text-[13px] font-semibold text-body">{s.label[lang]}</dt>
              <dd className={`mt-1 font-display text-2xl font-extrabold ${s.warn ? "text-rust" : "text-forest"}`}>{s.value[lang]}</dd>
              <dd className="text-xs text-muted">{s.note[lang]}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-6 rounded-3xl border border-line bg-white p-5">
          <div className="flex items-center justify-between"><h2 className="font-display text-lg font-bold">{d.verificationQueue}</h2><span className="text-sm font-semibold text-leaf">{t.common.seeAll} {num(14, lang)} →</span></div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs text-muted"><tr><th className="py-2 font-semibold">{d.person}</th><th className="py-2 font-semibold">{d.role}</th><th className="py-2 font-semibold">{d.area}</th><th className="py-2 font-semibold">{d.checks}</th><th className="py-2 text-right font-semibold">{d.action}</th></tr></thead>
              <tbody>
                {ad.queue.map((q) => (
                  <tr key={q.name.en} className="border-t border-[#F0EDE0]">
                    <td className="py-3"><div className="font-semibold">{q.name[lang]}</div><div className="text-xs text-muted">{q.joined[lang]}</div></td>
                    <td className="py-3"><Chip tone={q.role === "farmer" ? "mint" : "wheat"}>{q.role === "farmer" ? t.common.farmer : t.common.investor}</Chip></td>
                    <td className="py-3 text-body">{q.area[lang]}</td>
                    <td className={`py-3 ${q.action === "docs" ? "font-semibold text-rust" : "text-body"}`}>{q.checks[lang]}</td>
                    <td className="py-3 text-right">
                      {q.action === "docs" ? (
                        <button type="button" className="min-h-9 rounded-lg border border-rust px-3 text-xs font-bold text-rust">{d.askDocs}</button>
                      ) : (
                        <span className="inline-flex gap-2">
                          <button type="button" className="min-h-9 rounded-lg border border-forest px-3 text-xs font-bold text-forest">{d.review}</button>
                          <button type="button" className="min-h-9 rounded-lg bg-forest px-3 text-xs font-bold text-white">{d.approve}</button>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          <section className="rounded-3xl border border-line bg-white p-5">
            <h2 className="font-display text-lg font-bold">{d.byType}</h2>
            <p className="text-sm text-muted">{num(total, lang)} {d.inTotal}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {ad.byType.map((x) => (
                <li key={x.label.en} className="grid grid-cols-[110px_1fr_28px] items-center gap-3 text-sm">
                  <span className="text-body">{x.label[lang]}</span>
                  <span className="h-3 overflow-hidden rounded-r-[4px] bg-[#EFEDE2]"><span className="block h-full rounded-r-[4px] bg-fresh" style={{ width: `${(x.value / max) * 100}%` }} /></span>
                  <span className="text-right font-bold tabular-nums">{num(x.value, lang)}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-3xl border border-line bg-white p-5">
            <h2 className="font-display text-lg font-bold">{d.needsAttention}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {ad.attention.map((a) => (
                <li key={a.text.en} className="rounded-2xl bg-cream p-3.5 text-sm leading-relaxed">
                  <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${tag[a.tone]}`}>{a.tag[lang]}</span>
                  <p className="mt-1.5 text-body">{a.text[lang]}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-3xl border border-line bg-white p-5">
            <h2 className="font-display text-lg font-bold">{d.recentActivity}</h2>
            <ol className="mt-4 flex flex-col gap-3.5 text-sm">
              {ad.activity.map((a) => (
                <li key={a.when} className="flex gap-3"><span className="w-11 shrink-0 font-semibold tabular-nums text-leaf">{a.when}</span><span className="text-body">{a.text[lang]}</span></li>
              ))}
            </ol>
          </section>
        </div>
        <p className="mt-8 text-center text-xs text-muted">{t.common.sampleData}</p>
      </main>
    </div>
  );
}
