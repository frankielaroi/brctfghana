export default function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p className={`font-mono text-[11px] font-semibold tracking-[0.2em] uppercase mb-4 flex items-center gap-3 ${onDark ? "text-gold" : "text-brand-red"}`}>
      <span className={`rule block w-8 h-[1px] ${onDark ? "bg-gold/60" : "bg-brand-red/50"}`}></span>
      {children}
    </p>
  );
}
