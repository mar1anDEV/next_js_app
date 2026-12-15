/**
 * Small rounded tag, e.g. for genres. `active` highlights it in yellow.
 */
export default function Pill({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <div
      className={`rounded-md border px-2.5 py-0.5 text-[13px] font-medium text-nowrap cursor-pointer transition-colors duration-200 ${
        active
          ? "border-yellow-400 bg-yellow-400/10 text-yellow-400"
          : "border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/20"
      }`}
    >
      {children}
    </div>
  );
}
