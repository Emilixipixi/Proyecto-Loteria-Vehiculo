interface PropiedadesBarraProgreso {
  value: number;
  max: number;
  label?: string;
}

export function BarraProgreso({ value, max, label }: PropiedadesBarraProgreso) {
  const pct = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className="w-full">
      {label && (
        <div className="mb-2 flex elementos-center justify-between text-sm">
          <span className="text-white/60">{label}</span>
          <span className="font-mono-num font-semibold text-[var(--color-dorado)]">{pct}%</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-dorado-deep)] to-[var(--color-dorado)] transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
