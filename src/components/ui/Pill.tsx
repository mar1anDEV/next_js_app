export default function Pill({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <div
      className={`rounded-md border px-3 py-1 text-xs font-semibold text-nowrap ${
        active
          ? "border-yellow-400 bg-yellow-400/10 text-yellow-400"
          : "border-white/15 bg-white/[0.04] text-white/80"
      }`}
    >
      <span className={active ? "text-yellow-400":"text-white"}>{children}</span>
    </div>
  );
}