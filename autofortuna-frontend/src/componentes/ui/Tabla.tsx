import type { ReactNode } from 'react';
import { EstadoVacio } from './EstadoVacio';

export interface Columna<T> {
  header: string;
  renderizador: (row: T) => ReactNode;
  className?: string;
}

interface PropiedadesTabla<T> {
  columnas: Columna<T>[];
  data: T[];
  extractorClave: (row: T) => string;
  etiquetaVacio?: string;
}

export function Tabla<T>({ columnas, data, extractorClave, etiquetaVacio = 'No hay registros' }: PropiedadesTabla<T>) {
  if (data.length === 0) return <EstadoVacio titulo={etiquetaVacio} descripcion="Ajusta los filtros o vuelve más tarde." />;

  return (
    <div className="overflow-x-auto rounded-[var(--radius-af-md)] border border-white/[0.06]">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.03]">
            {columnas.map((col) => (
              <th key={col.header} className="px-5 py-3.5 font-medium text-white/50 whitespace-nowrap">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={extractorClave(row)} className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02] transition-colors">
              {columnas.map((col) => (
                <td key={col.header} className={`px-5 py-3.5 text-white/85 whitespace-nowrap ${col.className ?? ''}`}>
                  {col.renderizador(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
