import type { ReactNode } from 'react';
import clsx from 'clsx';

type Tono = 'dorado' | 'verde' | 'azul' | 'rojo' | 'gris';

const tonos: Record<Tono, string> = {
  dorado: 'bg-[var(--color-dorado)]/15 text-[var(--color-dorado)] border-[var(--color-dorado)]/30',
  verde: 'bg-[var(--color-verde)]/15 text-[#5fbf65] border-[var(--color-verde)]/30',
  azul: 'bg-[var(--color-azul)]/15 text-[#5b9ce6] border-[var(--color-azul)]/30',
  rojo: 'bg-[var(--color-rojo)]/15 text-[#e57373] border-[var(--color-rojo)]/30',
  gris: 'bg-white/[0.06] text-[var(--color-gris-claro)] border-white/10',
};

export function Insignia({ tono = 'gris', children }: { tono?: Tono; children: ReactNode }) {
  return (
    <span className={clsx('inline-flex elementos-center rounded-full border px-2.5 py-1 text-xs font-medium font-mono-num', tonos[tono])}>
      {children}
    </span>
  );
}
