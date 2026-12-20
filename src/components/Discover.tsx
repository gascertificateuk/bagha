"use client";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import { divisions, type Location, type Place } from "@/lib/data/geo";
import { categories, farmers, investors, type CategoryId } from "@/lib/data/sample";
import { num } from "@/lib/format";
import { FarmerCard, InvestorCard } from "./cards";
import { Lock, Pin } from "./Icons";

type Mode = "farmers" | "investors";

// Money ranges used by the "budget" filter, in taka. Index matches t.discover.budgets.
const BUDGETS: [number, number][] = [[0, 100000], [100000, 300000], [300000, 500000], [500000, Infinity]];
const EXPERIENCE = [0, 5, 10, 15];

const kids = (list: Place[] | undefined, id: string) => list?.find((x) => x.id === id)?.children ?? [];

/**
 * The full discovery page: a 5-level location picker (Division > District > Upazila > Union > Village),
 * farming types and filters. Every choice is saved in the address bar, so a search can be shared or bookmarked.
 */
export function Discover({ mode, t, lang }: { mode: Mode; t: Dictionary; lang: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const d = t.discover;

  const [loc, setLoc] = useState({
    division: params.get("division") ?? "",
    district: params.get("district") ?? "",
    upazila: params.get("upazila") ?? "",
    union: params.get("union") ?? "",
    village: params.get("village") ?? "",
  });
  const [cats, setCats] = useState<CategoryId[]>(() => (params.get("cat")?.split(",").filter(Boolean) as CategoryId[]) ?? []);
  const [budget, setBudget] = useState(params.get("budget") ?? "");
  const [experience, setExperience] = useState(Number(params.get("exp") ?? 0));
  const [facilities, setFacilities] = useState<number[]>(() => params.get("fac")?.split(",").filter(Boolean).map(Number) ?? []);
  const [sort, setSort] = useState(params.get("sort") ?? "nearest");

  // Keep the address bar in step with the filters (no page reload, no new history entry).
  function sync(next: Record<string, string>) {
    const q = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) q.set(k, v);
      else q.delete(k);
    }
    router.replace(`${pathname}${q.size ? `?${q}` : ""}`, { scroll: false });
  }

  const levels = [
    { key: "division", label: d.division, any: d.anyDivision, options: divisions },
    { key: "district", label: d.district, any: d.anyDistrict, options: kids(divisions, loc.division) },
    { key: "upazila", label: d.upazila, any: d.anyUpazila, options: kids(kids(divisions, loc.division), loc.district) },
    { key: "union", label: d.union, any: d.anyUnion, options: kids(kids(kids(divisions, loc.division), loc.district), loc.upazila) },
    {
      key: "village", label: d.village, any: d.anyVillage,
      options: kids(kids(kids(kids(divisions, loc.division), loc.district), loc.upazila), loc.union),
    },
  ] as const;

  function chooseLevel(index: number, value: string) {
    const keys = levels.map((l) => l.key);
    const next = { ...loc, [keys[index]]: value };
    // Changing a level clears every level below it.
    keys.slice(index + 1).forEach((k) => (next[k] = ""));
    setLoc(next);
    sync(next);
  }

  function toggleCat(id: CategoryId) {
    const next = cats.includes(id) ? cats.filter((c) => c !== id) : [...cats, id];
    setCats(next);
    sync({ cat: next.join(",") });
  }

  function toggleFacility(i: number) {
    const next = facilities.includes(i) ? facilities.filter((x) => x !== i) : [...facilities, i];
    setFacilities(next);
    sync({ fac: next.join(",") });
  }

  function clearAll() {
    setLoc({ division: "", district: "", upazila: "", union: "", village: "" });
    setCats([]); setBudget(""); setExperience(0); setFacilities([]);
    router.replace(pathname, { scroll: false });
  }

  const inArea = (l: Location) =>
    (!loc.division || l.division === loc.division) &&
    (!loc.district || l.district === loc.district) &&
    (!loc.upazila || l.upazila === loc.upazila) &&
    // Union and village are private details: they narrow the match but are never printed on a card.
    (!loc.union || l.union === undefined || l.union === loc.union);

  // "Nearest" = same upazila first, then same district, then same division.
  const closeness = (l: Location) =>
    (loc.upazila && l.upazila === loc.upazila ? 0 : 3) + (loc.district && l.district === loc.district ? 0 : 2) + (loc.division && l.division === loc.division ? 0 : 1);

  const results = useMemo(() => {
    const range = budget === "" ? null : BUDGETS[Number(budget)];
    const catOk = (list: CategoryId[]) => !cats.length || list.some((c) => cats.includes(c));
    if (mode === "farmers") {
      const list = farmers.filter((f) =>
        inArea(f.location) && catOk(f.categories) && f.years >= experience &&
        (!range || (f.need >= range[0] && f.need < range[1])) &&
        facilities.every((x) => f.facilities.includes(x)));
      return list.sort((a, b) =>
        sort === "experience" ? b.years - a.years : sort === "budget" ? b.need - a.need : closeness(a.location) - closeness(b.location));
    }
    const list = investors.filter((i) =>
      inArea(i.location) && catOk(i.categories) && (!range || (i.budgetMax >= range[0] && i.budgetMin < range[1])));
    return list.sort((a, b) => (sort === "budget" ? b.budgetMax - a.budgetMax : closeness(a.location) - closeness(b.location)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, loc, cats, budget, experience, facilities, sort]);

  const chosenPlaces = levels.map((l) => l.options.find((o) => o.id === loc[l.key])?.name[lang]).filter(Boolean);
  const where = chosenPlaces.length ? chosenPlaces.slice().reverse().join(", ") : d.allBangladesh;
  const label = "flex flex-col gap-1.5 text-[13px] font-semibold text-body";
  const chip = (on: boolean) =>
    `min-h-10 rounded-full border px-3.5 text-sm font-semibold transition ${on ? "border-forest bg-forest text-white" : "border-field bg-white text-ink hover:border-forest"}`;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      {/* Location: the main way people search */}
      <section aria-labelledby="loc-h" className="rounded-[28px] border border-line bg-white p-5 shadow-[var(--shadow-float)] sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="loc-h" className="font-display text-xl font-bold text-forest">{d.location}</h2>
          <span className="text-[13px] text-muted">{d.locationHint}</span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {levels.map((l, i) => (
            <label key={l.key} className={label}>
              <span className="flex items-center gap-1.5"><span className="flex size-5 items-center justify-center rounded-full bg-mint text-[11px] font-bold text-forest">{num(i + 1, lang)}</span>{l.label}</span>
              <select className="field" value={loc[l.key]} disabled={i > 0 && !loc[levels[i - 1].key]} onChange={(e) => chooseLevel(i, e.target.value)}>
                <option value="">{l.any}</option>
                {l.options.map((o) => <option key={o.id} value={o.id}>{o.name[lang]}</option>)}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDE0] pt-4">
          <p className="m-0 flex items-center gap-1.5 text-[15px]"><Pin /><span className="text-muted">{d.searchingIn}</span> <strong className="text-forest">{where}</strong></p>
          <p className="m-0 flex items-center gap-1.5 text-[13px] text-muted"><Lock className="size-3.5" />{mode === "farmers" ? d.privacyFarmers : d.privacyInvestors}</p>
        </div>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[290px_1fr]">
        {/* Filters. On phones they fold away so results come first. */}
        <details className="group rounded-3xl border border-line bg-white lg:self-start" open>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 font-display text-lg font-bold text-forest">
            {d.filters}
            <span aria-hidden className="text-leaf transition group-open:rotate-180">⌄</span>
          </summary>
          <div className="flex flex-col gap-6 border-t border-[#F0EDE0] p-5">
            <fieldset>
              <legend className="mb-2.5 text-sm font-bold">{d.farmingType}</legend>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button key={c.id} type="button" aria-pressed={cats.includes(c.id)} onClick={() => toggleCat(c.id)} className={chip(cats.includes(c.id))}>{c.name[lang]}</button>
                ))}
              </div>
            </fieldset>

            <label className={label}>
              <span className="text-sm font-bold text-ink">{mode === "farmers" ? d.theyNeed : d.investmentBudget}</span>
              <select className="field" value={budget} onChange={(e) => { setBudget(e.target.value); sync({ budget: e.target.value }); }}>
                <option value="">{d.anyAmount}</option>
                {d.budgets.map((b, i) => <option key={b} value={i}>{b}</option>)}
              </select>
            </label>

            {mode === "farmers" && (
              <>
                <label className={label}>
                  <span className="text-sm font-bold text-ink">{d.farmingExperience}</span>
                  <select className="field" value={experience} onChange={(e) => { setExperience(Number(e.target.value)); sync({ exp: e.target.value === "0" ? "" : e.target.value }); }}>
                    {EXPERIENCE.map((y) => <option key={y} value={y}>{y ? `${num(y, lang)}${d.yearsPlus}` : d.anyExperience}</option>)}
                  </select>
                </label>
                <fieldset>
                  <legend className="mb-2.5 text-sm font-bold">{d.facilities}</legend>
                  <div className="flex flex-col gap-1">
                    {d.facilityOptions.map((f, i) => (
                      <label key={f} className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
                        <input type="checkbox" className="size-5 accent-forest" checked={facilities.includes(i)} onChange={() => toggleFacility(i)} />{f}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </>
            )}
            <button type="button" onClick={clearAll} className="min-h-11 self-start text-sm font-semibold text-leaf underline underline-offset-4">{t.common.clearAll}</button>
          </div>
        </details>

        <section aria-live="polite" aria-label={mode === "farmers" ? d.farmersMatch : d.investorsMatch}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-[17px]"><strong className="font-display text-2xl text-forest">{num(results.length, lang)}</strong> {mode === "farmers" ? d.farmersMatch : d.investorsMatch}</p>
            <label className="flex items-center gap-2 text-sm font-semibold text-body">{d.sortBy}
              <select className="field !min-h-10 !w-auto" value={sort} onChange={(e) => { setSort(e.target.value); sync({ sort: e.target.value === "nearest" ? "" : e.target.value }); }}>
                <option value="nearest">{d.sortNearest}</option>
                {mode === "farmers" && <option value="experience">{d.sortExperience}</option>}
                <option value="budget">{d.sortBudget}</option>
              </select>
            </label>
          </div>
          {results.length ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {mode === "farmers"
                ? (results as typeof farmers).map((f) => <FarmerCard key={f.id} f={f} t={t} lang={lang} />)
                : (results as typeof investors).map((i) => <InvestorCard key={i.id} i={i} t={t} lang={lang} />)}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-field bg-white p-10 text-center">
              <p className="m-0 text-[17px] text-body">{mode === "farmers" ? d.noneFarmers : d.noneInvestors}</p>
              <button type="button" onClick={clearAll} className="mt-4 min-h-11 rounded-xl border-[1.5px] border-forest px-5 font-semibold text-forest hover:bg-mint">{t.common.clearAll}</button>
            </div>
          )}
          <p className="mt-6 text-center text-xs text-muted">{t.common.sampleData}</p>
        </section>
      </div>
    </div>
  );
}
