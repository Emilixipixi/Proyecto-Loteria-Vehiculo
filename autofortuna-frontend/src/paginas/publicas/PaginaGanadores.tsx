import { MapPin, Trophy } from 'lucide-react';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { Migas } from '../../componentes/ui/Migas';
import { ganadoresSimulados } from '../../datos/datosSimulados';
import { formatearFecha } from '../../utilidades/formato';
import { RUTAS } from '../../constantes/rutas';

export function PaginaGanadores() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <Migas elementos={[{ label: 'Inicio', to: RUTAS.home }, { label: 'Ganadores' }]} />

      <div className="mt-6 mb-12 text-center">
        <span className="inline-flex elementos-center gap-2 rounded-full border border-[var(--color-dorado)]/30 bg-[var(--color-dorado)]/10 px-4 py-1.5 text-xs font-semibold text-[var(--color-dorado)]">
          <Trophy size={13} /> Galería de ganadores
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">Historias que ya se cumplieron</h1>
        <p className="mt-3 max-w-xl mx-auto text-white/50">Cada edición entregamos un vehículo 0km a un ganador real, verificado ante notario público.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ganadoresSimulados.map((g) => (
          <Tarjeta key={g.id} interactiva relleno="none" className="overflow-hidden">
            <img src={g.fotoUrl} alt={g.nombre} className="h-60 w-full object-cover" />
            <div className="p-6">
              <h3 className="font-display text-lg font-semibold text-white">{g.nombre}</h3>
              <div className="mt-1.5 flex elementos-center gap-1.5 text-xs text-white/40">
                <MapPin size={13} /> {g.ciudad} · {formatearFecha(g.fecha)}
              </div>
              <p className="mt-4 text-sm text-white/55 leading-relaxed">"{g.testimonio}"</p>
              <div className="mt-4 inline-flex elementos-center gap-1.5 rounded-full bg-[var(--color-dorado)]/10 px-3 py-1 text-xs font-medium text-[var(--color-dorado)]">
                <Trophy size={12} /> {g.vehiculo}
              </div>
            </div>
          </Tarjeta>
        ))}
      </div>
    </div>
  );
}
