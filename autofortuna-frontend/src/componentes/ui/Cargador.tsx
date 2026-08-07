export function Cargador({ label = 'Cargando...' }: { label?: string }) {
  return (
    <div className="flex flex-col elementos-center justify-center gap-3 py-12">
      <div className="h-9 w-9 rounded-full border-2 border-[var(--color-dorado)]/25 border-t-[var(--color-dorado)] animate-spin" />
      <span className="text-sm text-white/50">{label}</span>
    </div>
  );
}

export function Esqueleto({ className = 'h-4 w-full' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-white/[0.06] ${className}`} />;
}
