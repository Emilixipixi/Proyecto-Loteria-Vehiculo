import { SlidersHorizontal } from 'lucide-react';
import { Selector } from '../ui/Selector';
import { BarraBusqueda } from '../ui/BarraBusqueda';

interface ConfiguracionFiltro {
  label: string;
  value: string;
  onChange: (value: string) => void;
  opciones: { value: string; label: string }[];
}

interface PropiedadesBarraFiltros {
  busqueda: string;
  alCambiarBusqueda: (value: string) => void;
  filtros?: ConfiguracionFiltro[];
}

export function BarraFiltros({ busqueda, alCambiarBusqueda, filtros = [] }: PropiedadesBarraFiltros) {
  return (
    <div className="mb-5 flex flex-col gap-3 rounded-[var(--radius-af-md)] border border-white/[0.06] bg-[var(--color-negro-card)] p-4 sm:flex-row sm:elementos-center sm:flex-wrap">
      <div className="flex elementos-center gap-2 text-white/40">
        <SlidersHorizontal size={16} />
        <span className="text-sm hidden sm:inline">Filtros</span>
      </div>
      <BarraBusqueda value={busqueda} onChange={alCambiarBusqueda} placeholder="Buscar..." />
      {filtros.map((f) => (
        <div key={f.label} className="w-full sm:w-44">
          <Selector
            aria-label={f.label}
            placeholder={f.label}
            value={f.value}
            onChange={(e) => f.onChange(e.target.value)}
            opciones={f.opciones}
          />
        </div>
      ))}
    </div>
  );
}
