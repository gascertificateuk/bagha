import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { farmerDash as fd } from "@/lib/data/dashboard";
import { href, taka } from "@/lib/format";
import { Avatar, Chip, Progress } from "@/components/ui";
import { DashSidebar } from "@/components/DashSidebar";
import { Camera, Chat, Doc, Minus, Plus } from "@/components/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.dash.myProject, robots: { index: false } };
}

// The farmer's home screen. Big buttons and plain words first: many farmers use a basic phone.
export default async function FarmerDashboard() {
  const { t, lang } = await getDictionary();
  const d = t.dash;
  const anchors = ["#top", "#project", "#expenses", "#news", "#agreement", "#todo"];
  const menu = d.menuFarmer.map((label, i) => ({ label, href: anchors[i], active: i === 0, badge: i === 3 ? 2 : undefined }));
  const actions = [
    { label: d.addExpense, icon: <Minus />, look: "bg-forest text-white", iconLook: "bg-white/15", href: "#expenses" },
    { label: d.addSale, icon: <Plus />, look: "bg-gold text-ink", iconLook: "bg-white/45", href: "#expenses" },
    { label: d.postPhoto, icon: <Camera />, look: "bg-white text-ink border border-line", iconLook: "bg-mint text-forest", href: "#project" },
    { label: d.messagePartner, icon: <Chat />, look: "bg-white text-ink border border-line", iconLook: "bg-mint text-forest", href: "#news" },
  ];
  const inHand = fd.received - fd.spent;

  return (
    <div id="top" className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[240px_1fr]">
      <DashSidebar items={menu} />
      <div className="flex min-w-0 flex-col gap-6">
        <header className="flex flex-wrap items-center gap-4">
          <Avatar photo="abdul" initials="AK" alt="" size={64} />
          <div className="flex-1">
            <h1 className="font-display text-[clamp(26px,3.4vw,38px)] font-extrabold text-forest">{d.farmerHello}</h1>
            <p className="text-body">{d.farmerSub}</p>
          </div>
          <Chip>✓ {t.common.verifiedFarmer}</Chip>
        </header>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {actions.map((a) => (
            <Link key={a.label} href={a.href} className={`lift flex min-h-[112px] flex-col justify-between gap-3 rounded-3xl p-4 text-lg font-bold no-underline ${a.look}`}>
              <span className={`flex size-11 items-center justify-center rounded-2xl ${a.iconLook}`}>{a.icon}</span>
              {a.label}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[1fr_340px]">
          <div className="flex min-w-0 flex-col gap-6">
            <section id="project" className="rounded-[28px] border border-line bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div><div className="text-sm text-muted">{d.myProject}</div><h2 className="font-display text-2xl font-bold">{fd.project[lang]}</h2></div>
                <Chip tone="gold">{fd.month[lang]}</Chip>
              </div>
              <ol className="mt-5 grid grid-cols-5 gap-1.5" aria-label={fd.month[lang]}>
                {fd.stages.map((s, i) => (
                  <li key={s.en} className="flex flex-col gap-1.5">
                    <span className={`h-2 rounded-full ${i < fd.stage ? "bg-fresh" : i === fd.stage ? "bg-gold" : "bg-[#EFEDE2]"}`} />
                    <span className={`text-xs ${i <= fd.stage ? "font-semibold text-ink" : "text-muted"}`}>{s[lang]}</span>
                  </li>
                ))}
              </ol>
              <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-cream flex items-baseline justify-between gap-3 p-4 sm:block"><dt className="text-[13px] text-muted">{d.received}</dt><dd className="font-display text-xl font-bold text-forest sm:text-2xl">{taka(fd.received, lang)}</dd></div>
                <div className="rounded-2xl bg-cream flex items-baseline justify-between gap-3 p-4 sm:block"><dt className="text-[13px] text-muted">{d.spent}</dt><dd className="font-display text-xl font-bold sm:text-2xl">{taka(fd.spent, lang)}</dd></div>
                <div className="rounded-2xl bg-mint flex items-baseline justify-between gap-3 p-4 sm:block"><dt className="text-[13px] text-muted">{d.inHand}</dt><dd className="font-display text-xl font-bold text-forest sm:text-2xl">{taka(inHand, lang)}</dd></div>
              </dl>
              <Progress value={(fd.spent / fd.received) * 100} className="mt-4" />
              <p className="mt-4 rounded-2xl bg-mint px-4 py-3 text-[15px] text-forest">✓ {d.onTrack}</p>
            </section>

            <section id="expenses" className="rounded-[28px] border border-line bg-white p-6">
              <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">{d.recentExpenses}</h2><span className="text-sm font-semibold text-leaf">{t.common.seeAll}</span></div>
              <ul className="mt-4 divide-y divide-[#F0EDE0]">
                {fd.expenses.map((e) => (
                  <li key={e.what.en} className="flex items-center gap-3 py-3.5">
                    <div className="min-w-0 flex-1"><div className="font-semibold">{e.what[lang]}</div><div className="text-sm text-muted">{e.date[lang]}</div></div>
                    <span className="font-bold tabular-nums">{taka(e.amount, lang)}</span>
                    {e.receipt
                      ? <span className="whitespace-nowrap text-sm font-semibold text-leaf">✓ {d.receipt}</span>
                      : <span className="whitespace-nowrap rounded-lg bg-wheat px-2.5 py-1 text-xs font-bold text-wheat-ink">+ {d.receipt}</span>}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="flex flex-col gap-6">
            <section id="todo" className="rounded-[28px] border border-line bg-white p-6">
              <h2 className="font-display text-xl font-bold">{d.todo}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {fd.tasks.map((task) => (
                  <li key={task.text.en} className="flex items-center gap-3 rounded-2xl bg-cream p-3.5">
                    <span className="rounded-xl bg-white px-2.5 py-1.5 text-center text-xs font-bold text-forest">{task.date[lang]}</span>
                    <span className="font-semibold">{task.text[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section id="agreement" className="flex items-center gap-4 rounded-[28px] bg-forest p-6 text-white">
              <Doc className="size-8 shrink-0 text-gold" />
              <div className="flex-1"><h2 className="font-bold">{d.agreement}</h2><p className="text-sm text-mist">{fd.agreementSub[lang]}</p></div>
              <span className="rounded-xl bg-white px-3.5 py-2 text-sm font-bold text-forest">{d.open}</span>
            </section>
            <section id="news" className="rounded-[28px] border border-line bg-white p-6">
              <h2 className="font-display text-xl font-bold">{d.whatsNew}</h2>
              <ul className="mt-4 flex flex-col gap-3 text-[15px]">
                {fd.news.map((n) => <li key={n.who} className="leading-relaxed"><strong>{n.who}</strong> {n.text[lang]}</li>)}
              </ul>
            </section>
          </div>
        </div>
        <p className="text-center text-xs text-muted">{t.common.sampleData} · <Link href={href(lang, "/dashboard/investor")} className="text-leaf">{t.common.investor}</Link> · <Link href={href(lang, "/admin")} className="text-leaf">Admin</Link></p>
      </div>
    </div>
  );
}
