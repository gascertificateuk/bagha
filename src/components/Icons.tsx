// Small line icons. Decorative by default (aria-hidden).
type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };

export const Pin = ({ className = "size-4" }: P) => (<svg {...base} className={className}><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>);
export const Arrow = ({ className = "size-4" }: P) => (<svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const Shield = ({ className = "size-4" }: P) => (<svg {...base} className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>);
export const Person = ({ className = "size-4" }: P) => (<svg {...base} className={className}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>);
export const Doc = ({ className = "size-4" }: P) => (<svg {...base} className={className}><path d="M6 2h9l5 5v15H6z" /><path d="M9 13h8M9 17h6" /></svg>);
export const Chart = ({ className = "size-4" }: P) => (<svg {...base} className={className}><path d="M3 20h18M6 16V10M11 16V6M16 16v-4" /></svg>);
export const Lock = ({ className = "size-4" }: P) => (<svg {...base} className={className}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>);
export const SearchIcon = ({ className = "size-4" }: P) => (<svg {...base} className={className}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>);
export const MenuIcon = ({ className = "size-5" }: P) => (<svg {...base} className={className}><path d="M4 7h16M4 12h16M4 17h10" /></svg>);
export const Close = ({ className = "size-5" }: P) => (<svg {...base} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const Camera = ({ className = "size-6" }: P) => (<svg {...base} className={className}><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>);
export const Chat = ({ className = "size-6" }: P) => (<svg {...base} className={className}><path d="M4 5h16v11H8l-4 4z" /></svg>);
export const Plus = ({ className = "size-6" }: P) => (<svg {...base} className={className}><path d="M12 5v14M5 12h14" /></svg>);
export const Minus = ({ className = "size-6" }: P) => (<svg {...base} className={className}><path d="M5 12h14" /></svg>);
export const Home = ({ className = "size-5" }: P) => (<svg {...base} className={className}><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z" /></svg>);

export function VerifiedTick({ className = "size-4", label = "Verified" }: P & { label?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label={label}>
      <circle cx="12" cy="12" r="10" fill="#65A66B" />
      <path d="m8 12 3 3 5-6" stroke="#fff" strokeWidth="2.2" fill="none" />
    </svg>
  );
}
