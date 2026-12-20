import Link from "next/link";

export type DashItem = { label: string; href: string; badge?: number; active?: boolean };

/** Left menu on the dashboards. On phones it becomes a row of tabs you can swipe. */
export function DashSidebar({ items, footer }: { items: DashItem[]; footer?: React.ReactNode }) {
  return (
    <nav aria-label="Dashboard" className="lg:sticky lg:top-24 lg:self-start">
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:rounded-3xl lg:border lg:border-line lg:bg-white lg:p-3">
        {items.map((it) => (
          <li key={it.label} className="shrink-0">
            <Link
              href={it.href}
              aria-current={it.active ? "page" : undefined}
              className={`flex min-h-11 items-center justify-between gap-3 rounded-xl px-4 text-[15px] font-semibold no-underline ${it.active ? "bg-forest text-white" : "bg-white text-ink hover:bg-mint lg:bg-transparent"}`}
            >
              {it.label}
              {it.badge ? <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${it.active ? "bg-white/20" : "bg-gold text-ink"}`}>{it.badge}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
      {footer && <div className="mt-4 hidden lg:block">{footer}</div>}
    </nav>
  );
}
