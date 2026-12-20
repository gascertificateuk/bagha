import Link from "next/link";

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="12" fill="#174D35" />
      <path d="M12 27c0-8 6-14 16-15-1 9-6 15-14 15" fill="#65A66B" />
      <path d="M12 28c3-5 7-8 12-10" stroke="#E9B949" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ href, tagline }: { href: string; tagline: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 text-forest no-underline">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] font-extrabold tracking-tight">Bagha</span>
        <span className="mt-1 font-bangla text-xs text-muted">বাঘা · {tagline}</span>
      </span>
    </Link>
  );
}
