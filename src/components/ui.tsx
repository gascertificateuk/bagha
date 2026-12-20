import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { images, type ImageKey } from "@/lib/images";
import { Arrow } from "./Icons";

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "gold" | "outline" | "white"; size?: "lg" | "md"; className?: string };

/** The four button styles from the design system. Large = 56px, medium = 44px (thumb-friendly). */
export function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: BtnProps) {
  const look = {
    primary: "bg-forest text-white hover:bg-forest-dark",
    gold: "bg-gold text-ink hover:brightness-95",
    outline: "border-[1.5px] border-forest text-forest hover:bg-mint",
    white: "bg-white text-forest hover:bg-cream",
  }[variant];
  const height = size === "lg" ? "min-h-14 px-6 text-[17px] font-bold rounded-[14px]" : "min-h-11 px-4 text-sm font-semibold rounded-xl";
  return (
    <Link href={href} className={`inline-flex items-center justify-center gap-2 no-underline transition hover:-translate-y-px ${height} ${look} ${className}`}>
      {children}
    </Link>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 font-semibold text-forest underline decoration-fresh underline-offset-4">
      {children} <Arrow />
    </Link>
  );
}

export function Chip({ children, tone = "mint" }: { children: ReactNode; tone?: "mint" | "gold" | "forest" | "sand" | "wheat" | "white" | "rust" }) {
  const look = {
    mint: "bg-mint text-forest", gold: "bg-gold text-ink", forest: "bg-forest text-white",
    sand: "bg-sand text-[#3E5A4A]", wheat: "bg-wheat text-wheat-ink", white: "bg-white text-forest", rust: "bg-blush text-rust",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${look}`}>{children}</span>;
}

export function Progress({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-[#EFEDE2] ${className}`} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full origin-left animate-grow rounded-full bg-fresh" style={{ width: `${value}%` }} />
    </div>
  );
}

export function Avatar({ photo, initials, alt, size = 64, tone = "mint" }: { photo?: ImageKey; initials: string; alt: string; size?: number; tone?: "mint" | "wheat" }) {
  const style = { width: size, height: size };
  if (photo) return <Image src={images[photo]} alt={alt} className="shrink-0 rounded-[18px] object-cover" style={style} sizes={`${size}px`} />;
  return (
    <div style={style} className={`flex shrink-0 items-center justify-center rounded-[18px] font-display font-extrabold ${tone === "mint" ? "bg-mint text-forest" : "bg-wheat text-wheat-ink"}`} aria-hidden>
      <span style={{ fontSize: size / 3 }}>{initials}</span>
    </div>
  );
}

export function SectionHead({ eyebrow, title, action }: { eyebrow: string; title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="mt-2.5 font-display text-[clamp(30px,3.4vw,44px)] font-bold leading-tight tracking-tight text-forest">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card border border-line bg-white ${className}`}>{children}</div>;
}

/** Top of an inner page: small label, big title, one line of help. */
export function PageIntro({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
      <div className="max-w-3xl animate-rise">
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="mt-3 font-display text-[clamp(32px,4.4vw,54px)] font-extrabold leading-[1.08] tracking-tight text-forest">{title}</h1>
        {text && <p className="mt-4 text-lg leading-relaxed text-body">{text}</p>}
      </div>
      {children}
    </section>
  );
}
