import type { LucideIcon } from 'lucide-react';
import { Tarjeta } from '../ui/Tarjeta';
import clsx from 'clsx';

interface PropiedadesTarjetaEstadistica {
  label: string;
  value: string;
  icono: LucideIcon;
  tendencia?: string;
  tendenciaPositiva?: boolean;
}

export function TarjetaEstadistica({ label, value, icono: Icono, tendencia, tendenciaPositiva }: PropiedadesTarjetaEstadistica) {
  return (
    <Tarjeta interactiva className="flex flex-col gap-3">
      <div className="flex elementos-center justify-between">
        <span className="text-sm text-white/50">{label}</span>
        <div className="rounded-full bg-[var(--color-dorado)]/12 p-2 text-[var(--color-dorado)]">
          <Icono size={16} />
        </div>
      </div>
      <span className="font-display font-mono-num text-2xl font-bold text-white">{value}</span>
      {tendencia && (
        <span className={clsx('text-xs font-medium', tendenciaPositiva ? 'text-[#5fbf65]' : 'text-[#e57373]')}>
          {tendenciaPositiva ? '↑' : '↓'} {tendencia}
        </span>
      )}
    </Tarjeta>
  );
}
