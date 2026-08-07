import { useState } from 'react';
import { Plus } from 'lucide-react';
import { preguntasFrecuentesSimuladas } from '../../../datos/datosSimulados';

export function SeccionFaq() {
  const [openId, setOpenId] = useState<string | null>(preguntasFrecuentesSimuladas[0]?.id ?? null);

  return (
    <section id="faq" className="bg-[var(--color-negro-soft)] py-20">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-dorado)]">Ayuda</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Preguntas frecuentes</h2>
        </div>

        <div className="flex flex-col gap-3">
          {preguntasFrecuentesSimuladas.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="rounded-[var(--radius-af-md)] border border-white/[0.08] bg-[var(--color-negro-card)] overflow-hidden">
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full elementos-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium text-white text-sm">{faq.pregunta}</span>
                  <Plus size={16} className={`shrink-0 text-[var(--color-dorado)] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm leading-relaxed text-white/55">{faq.respuesta}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
