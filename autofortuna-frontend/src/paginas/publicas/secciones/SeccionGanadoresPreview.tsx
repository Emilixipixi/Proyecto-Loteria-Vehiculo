import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Tarjeta } from '../../../componentes/ui/Tarjeta';
import { ganadoresSimulados } from '../../../datos/datosSimulados';
import { formatearFecha } from '../../../utilidades/formato';
import { RUTAS } from '../../../constantes/rutas';

export function SeccionGanadoresPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="mb-12 flex flex-col elementos-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-dorado)]">Historias reales</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Nuestros ganadores</h2>
        </div>
        <Link to={RUTAS.ganadores} className="flex elementos-center gap-1.5 text-sm font-semibold text-[var(--color-dorado)] hover:gap-2.5 transition-all">
          Ver todos <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {ganadoresSimulados.map((g) => (
          <Tarjeta key={g.id} interactiva relleno="none" className="overflow-hidden">
            <img src={g.fotoUrl} alt={g.nombre} className="h-56 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-display font-semibold text-white">{g.nombre}</h3>
              <div className="mt-1 flex elementos-center gap-1 text-xs text-white/40">
                <MapPin size={12} /> {g.ciudad} · {formatearFecha(g.fecha)}
              </div>
              <p className="mt-3 text-sm text-white/50 leading-relaxed line-clamp-3">"{g.testimonio}"</p>
              <div className="mt-3 text-xs font-medium text-[var(--color-dorado)]">Ganó: {g.vehiculo}</div>
            </div>
          </Tarjeta>
        ))}
      </div>
    </section>
  );
}
