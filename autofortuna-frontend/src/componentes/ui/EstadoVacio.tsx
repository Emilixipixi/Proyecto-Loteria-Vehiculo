import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface PropiedadesEstadoVacio {
  titulo: string;
  descripcion?: string;
  icono?: ReactNode;
  accion?: ReactNode;
}

export function EstadoVacio({ titulo, descripcion, icono, accion }: PropiedadesEstadoVacio) {
  return (
    <div className="flex flex-col elementos-center justify-center gap-3 rounded-[var(--radius-af-md)] border border-dashed border-white/10 py-16 text-center">
      <div className="rounded-full bg-white/5 p-4 text-white/30">{icono ?? <Inbox size={26} />}</div>
      <h4 className="font-display text-base font-semibold text-white">{titulo}</h4>
      {descripcion && <p className="max-w-sm text-sm text-white/50">{descripcion}</p>}
      {accion}
    </div>
  );
}
