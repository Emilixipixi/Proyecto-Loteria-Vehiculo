import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { vehiculoPrincipal } from '../../../datos/vehiculosSimulados';
import { formatearMoneda } from '../../../utilidades/formato';

export function SeccionPremio() {
  const [index, setIndex] = useState(0);
  const total = vehiculoPrincipal.imagenes.length;

  return (
    <section id="premio" className="bg-[var(--color-negro-soft)] py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-dorado)]">El premio</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            {vehiculoPrincipal.marca} {vehiculoPrincipal.modelo} {vehiculoPrincipal.anio}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:elementos-center">
          <div className="relative">
            <div className="ticket-shape overflow-hidden border border-white/10">
              <img src={vehiculoPrincipal.imagenes[index]} alt={vehiculoPrincipal.modelo} className="h-[340px] w-full object-cover sm:h-[420px]" />
            </div>
            <button
              onClick={() => setIndex((index - 1 + total) % total)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white backdrop-blur hover:bg-[var(--color-dorado)] hover:text-black transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setIndex((index + 1) % total)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white backdrop-blur hover:bg-[var(--color-dorado)] hover:text-black transition-colors"
              aria-label="Siguiente"
            >
              <ChevronRight size={18} />
            </button>
            <div className="mt-4 flex justify-center gap-2">
              {vehiculoPrincipal.imagenes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-[var(--color-dorado)]' : 'w-1.5 bg-white/20'}`}
                  aria-label={`Imagen ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-white/60 leading-relaxed mb-6">{vehiculoPrincipal.descripcion}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { label: 'Marca', value: vehiculoPrincipal.marca },
                { label: 'Modelo', value: vehiculoPrincipal.modelo },
                { label: 'Año', value: String(vehiculoPrincipal.anio) },
                { label: 'Color', value: vehiculoPrincipal.color },
              ].map((d) => (
                <div key={d.label} className="rounded-[var(--radius-af-sm)] border border-white/10 bg-[var(--color-negro-card)] p-4">
                  <div className="text-xs text-white/40">{d.label}</div>
                  <div className="font-display font-semibold text-white mt-0.5">{d.value}</div>
                </div>
              ))}
            </div>

            <div className="mb-6 rounded-[var(--radius-af-sm)] border border-[var(--color-dorado)]/25 bg-[var(--color-dorado)]/8 p-4">
              <div className="text-xs text-white/50">Valor comercial estimado</div>
              <div className="font-display font-mono-num text-2xl font-bold text-[var(--color-dorado)]">{formatearMoneda(vehiculoPrincipal.valorComercial)}</div>
            </div>

            <h4 className="font-display text-sm font-semibold text-white mb-3">Características</h4>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {vehiculoPrincipal.caracteristicas.map((c) => (
                <li key={c} className="flex elementos-center gap-2 text-sm text-white/60">
                  <CheckCircle2 size={15} className="text-[var(--color-verde)] shrink-0" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
