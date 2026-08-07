import { Star, PlayCircle } from 'lucide-react';
import { Tarjeta } from '../../../componentes/ui/Tarjeta';
import { testimoniosSimulados } from '../../../datos/datosSimulados';

export function SeccionTestimonios() {
  return (
    <section id="testimonios" className="bg-[var(--color-negro-soft)] py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-dorado)]">Comunidad</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Lo que dicen nuestros participantes</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimoniosSimulados.map((t) => (
            <Tarjeta key={t.id} interactiva>
              <div className="flex elementos-center gap-3">
                <img src={t.fotoUrl} alt={t.nombre} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-white text-sm">{t.nombre}</div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} className={i < t.calificacion ? 'fill-[var(--color-dorado)] text-[var(--color-dorado)]' : 'text-white/20'} />
                    ))}
                  </div>
                </div>
                {t.videoUrl && <PlayCircle size={20} className="ml-auto text-white/30" />}
              </div>
              <p className="mt-4 text-sm text-white/60 leading-relaxed">"{t.comentario}"</p>
            </Tarjeta>
          ))}
        </div>
      </div>
    </section>
  );
}
