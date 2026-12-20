import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { categoryById, farmerById, farmers, pastProjects, projects, testimonials } from "@/lib/data/sample";
import { publicArea } from "@/lib/data/geo";
import { href, num, taka } from "@/lib/format";
import { ArrowLink, Avatar, ButtonLink, Chip } from "@/components/ui";
import { ProjectCard } from "@/components/cards";
import { Chat, Lock, Pin, Shield, VerifiedTick } from "@/components/Icons";

export function generateStaticParams() {
  return farmers.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/farmers/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { lang } = await getDictionary();
  const f = farmerById(id);
  return { title: f ? f.name[lang] : undefined };
}

export default async function FarmerProfile({ params }: PageProps<"/[lang]/farmers/[id]">) {
  const { id } = await params;
  const f = farmerById(id);
  if (!f) notFound();
  const { t, lang } = await getDictionary();
  const pr = t.profile;
  const open = projects.filter((p) => p.farmerId === f.id);
  const past = pastProjects.filter((p) => p.farmerId === f.id);
  const quotes = testimonials.filter((q) => q.farmerId === f.id);
  const stats = [
    { label: t.common.experience, value: `${num(f.years, lang)} ${t.common.years}` },
    { label: pr.projectsOnBagha, value: num(past.length + open.length, lang) },
    { label: pr.partnersWorked, value: num(past.length ? past.length + 1 : 0, lang) },
    { label: pr.replies, value: pr.sameDay },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6">
      <header className="rounded-[32px] border border-line bg-white p-6 shadow-[var(--shadow-float)] sm:p-9">
        <div className="flex flex-wrap items-start gap-6">
          <Avatar photo={f.photo} initials={f.initials} alt={f.name[lang]} size={120} />
          <div className="min-w-0 flex-1 animate-rise">
            <div className="flex flex-wrap gap-2"><Chip>{t.common.farmer}</Chip><Chip tone="sand">✓ {pr.nidVerified}</Chip><Chip tone="sand">✓ {pr.phoneVerified}</Chip></div>
            <h1 className="mt-3 flex items-center gap-2 font-display text-[clamp(30px,4vw,46px)] font-extrabold tracking-tight text-forest">{f.name[lang]}<VerifiedTick className="size-7" label={t.common.verified} /></h1>
            <p className="mt-1 flex items-center gap-1.5 text-[15px] text-muted"><Pin />{publicArea(f.location, lang)}</p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto">
            <ButtonLink href={href(lang, "/dashboard/investor")} size="lg">{t.common.connect}</ButtonLink>
            <ButtonLink href={href(lang, "/dashboard/investor")} variant="outline"><Chat className="size-4" />{pr.message}</ButtonLink>
          </div>
        </div>
        <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-cream p-4"><dt className="text-[13px] text-muted">{s.label}</dt><dd className="mt-0.5 font-display text-xl font-bold text-forest">{s.value}</dd></div>
          ))}
        </dl>
        <p className="mt-5 flex items-start gap-2 text-[13px] text-muted"><Lock className="mt-0.5 size-3.5 shrink-0" />{pr.privateNote}</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="flex min-w-0 flex-col gap-12">
          <section>
            <h2 className="font-display text-2xl font-bold text-forest">{pr.ownWords}</h2>
            <blockquote className="mt-4 rounded-3xl border-l-4 border-gold bg-white p-6 text-lg leading-relaxed text-body">“{f.intro[lang]}”</blockquote>
          </section>

          {open.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-bold text-forest">{pr.lookingFor}</h2>
              <div className="mt-5 grid gap-6 md:grid-cols-2">{open.map((p) => <ProjectCard key={p.id} p={p} t={t} lang={lang} />)}</div>
            </section>
          )}

          {past.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-bold text-forest">{pr.past}</h2>
              <div className="mt-5 overflow-x-auto rounded-3xl border border-line bg-white">
                <table className="w-full min-w-[520px] text-left text-[15px]">
                  <thead className="bg-sand text-[13px] text-muted"><tr><th className="px-5 py-3 font-semibold">{pr.project}</th><th className="px-5 py-3 font-semibold">{pr.season}</th><th className="px-5 py-3 text-right font-semibold">{pr.result}</th><th className="px-5 py-3 font-semibold">{pr.status}</th></tr></thead>
                  <tbody>
                    {past.map((p) => (
                      <tr key={p.title.en} className="border-t border-[#F0EDE0]">
                        <td className="px-5 py-3.5 font-semibold">{p.title[lang]}</td>
                        <td className="px-5 py-3.5 text-body">{p.season[lang]}</td>
                        <td className={`px-5 py-3.5 text-right font-bold tabular-nums ${p.result < 0 ? "text-rust" : "text-forest"}`}>{p.result === 0 ? "—" : `${p.result < 0 ? "−" : "+"}${taka(Math.abs(p.result), lang)}`}</td>
                        <td className="px-5 py-3.5">{p.result === 0 ? <Chip tone="gold">{t.status.inProgress}</Chip> : p.status === "loss" ? <Chip tone="rust">{t.status.loss}</Chip> : <Chip>{t.status.completed}</Chip>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2.5 text-[13px] text-muted">{pr.lossesShown}</p>
            </section>
          )}

          {quotes.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-bold text-forest">{pr.partnersSay}</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {quotes.map((q) => (
                  <figure key={q.by.en} className="m-0 rounded-3xl border border-line bg-white p-6">
                    <blockquote className="m-0 leading-relaxed text-body">“{q.text[lang]}”</blockquote>
                    <figcaption className="mt-3 text-sm font-semibold text-forest">— {q.by[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-line bg-white p-5">
            <h2 className="font-display text-lg font-bold text-forest">{pr.farms}</h2>
            <div className="mt-3 flex flex-wrap gap-2">{f.categories.map((c) => <Chip key={c}>{categoryById(c).name[lang]}</Chip>)}</div>
            <h2 className="mt-6 font-display text-lg font-bold text-forest">{pr.facilities}</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {f.facilities.map((i) => <li key={i} className="flex items-center gap-2 text-[15px]"><Shield className="size-4 text-fresh" />{t.discover.facilityOptions[i]}</li>)}
            </ul>
            <div className="mt-6 rounded-2xl bg-cream p-4">
              <div className="text-[13px] text-muted">{t.discover.needs}</div>
              <div className="font-display text-2xl font-extrabold text-forest">{taka(f.need, lang)}</div>
              {open[0] && <div className="mt-2"><ArrowLink href={href(lang, `/projects/${open[0].id}`)}>{pr.seeOpen}</ArrowLink></div>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
