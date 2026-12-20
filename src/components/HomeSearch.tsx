"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import { divisions } from "@/lib/data/geo";
import { categories } from "@/lib/data/sample";
import { Lock, SearchIcon } from "./Icons";

/** Quick search on the homepage. Sends people to the full discovery page with their choices filled in. */
export function HomeSearch({ t, lang }: { t: Dictionary; lang: Locale }) {
  const router = useRouter();
  const [mode, setMode] = useState<"farmers" | "investors">("farmers");
  const [division, setDivision] = useState("rajshahi");
  const [district, setDistrict] = useState("bogura");
  const [upazila, setUpazila] = useState("");
  const [category, setCategory] = useState("");
  const districts = divisions.find((d) => d.id === division)?.children ?? [];
  const upazilas = districts.find((d) => d.id === district)?.children ?? [];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (division) q.set("division", division);
    if (district) q.set("district", district);
    if (upazila) q.set("upazila", upazila);
    if (category) q.set("cat", category);
    router.push(`/${lang}/${mode}?${q}`);
  }

  const tab = (active: boolean) => `min-h-11 rounded-[10px] px-4 text-[15px] font-semibold ${active ? "bg-white text-forest shadow-sm" : "text-muted"}`;
  const label = "flex flex-col gap-1.5 text-[13px] font-semibold text-body";

  return (
    <form onSubmit={submit} className="rounded-[28px] border border-line bg-white p-5 shadow-[var(--shadow-float)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-forest">{t.home.searchTitle}</h2>
          <p className="mt-1 text-[15px] text-muted">{t.home.searchHint}</p>
        </div>
        <div role="tablist" aria-label={t.home.searchTitle} className="flex rounded-2xl bg-sand p-1.5">
          <button type="button" role="tab" aria-selected={mode === "investors"} onClick={() => setMode("investors")} className={tab(mode === "investors")}>{t.home.tabInvestors}</button>
          <button type="button" role="tab" aria-selected={mode === "farmers"} onClick={() => setMode("farmers")} className={tab(mode === "farmers")}>{t.home.tabFarmers}</button>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className={label}>{t.discover.division}
          <select className="field" value={division} onChange={(e) => { setDivision(e.target.value); setDistrict(""); setUpazila(""); }}>
            <option value="">{t.discover.anyDivision}</option>
            {divisions.map((d) => <option key={d.id} value={d.id}>{d.name[lang]}</option>)}
          </select>
        </label>
        <label className={label}>{t.discover.district}
          <select className="field" value={district} disabled={!division} onChange={(e) => { setDistrict(e.target.value); setUpazila(""); }}>
            <option value="">{t.discover.anyDistrict}</option>
            {districts.map((d) => <option key={d.id} value={d.id}>{d.name[lang]}</option>)}
          </select>
        </label>
        <label className={label}>{t.discover.upazila}
          <select className="field" value={upazila} disabled={!district} onChange={(e) => setUpazila(e.target.value)}>
            <option value="">{t.discover.anyUpazila}</option>
            {upazilas.map((d) => <option key={d.id} value={d.id}>{d.name[lang]}</option>)}
          </select>
        </label>
        <label className={label}>{t.discover.farmingType}
          <select className="field" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">—</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
          </select>
        </label>
        <button type="submit" className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-forest text-base font-bold text-white hover:bg-forest-dark">
          <SearchIcon />{t.common.search}
        </button>
      </div>
      <p className="mt-3.5 flex items-center gap-1.5 text-[13px] text-muted"><Lock className="size-3.5" />{t.common.privacy}</p>
    </form>
  );
}
