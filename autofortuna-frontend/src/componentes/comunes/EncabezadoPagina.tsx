import type { ReactNode } from 'react';

interface PropiedadesEncabezadoPagina {
  titulo: string;
  descripcion?: string;
  accion?: ReactNode;
}

export function EncabezadoPagina({ titulo, descripcion, accion }: PropiedadesEncabezadoPagina) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:elementos-center sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">{titulo}</h1>
        {descripcion && <p className="mt-1 text-sm text-white/50">{descripcion}</p>}
      </div>
      {accion}
    </div>
  );
}
