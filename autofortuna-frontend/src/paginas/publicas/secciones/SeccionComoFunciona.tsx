import { UserPlus, Ticket, Mail, Clock, PartyPopper } from 'lucide-react';
import { Tarjeta } from '../../../componentes/ui/Tarjeta';

const pasos = [
  { icono: UserPlus, titulo: 'Regístrate', desc: 'Crea tu cuenta en menos de un minuto con tus datos básicos.' },
  { icono: Ticket, titulo: 'Compra boletos', desc: 'Elige un paquete o define tu propio monto múltiplo de $5.' },
  { icono: Mail, titulo: 'Recíbelos por correo', desc: 'Tus boletos electrónicos llegan al instante a tu bandeja.' },
  { icono: Clock, titulo: 'Espera el sorteo', desc: 'Sigue el conteo regresivo hasta la transmisión en vivo.' },
  { icono: PartyPopper, titulo: 'Conoce al ganador', desc: 'El sorteo se transmite en vivo con verificación notarial.' },
];

export function SeccionComoFunciona() {
  return (
    <section id="como-funciona" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-dorado)]">Proceso</span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">¿Cómo funciona?</h2>
        <p className="mt-3 text-white/50 max-w-xl mx-auto">Cinco pasos simples entre tú y las llaves de tu nuevo vehículo.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {pasos.map((p, i) => (
          <Tarjeta key={p.titulo} interactiva className="relative animate-fade-up" style={{ animationDelay: `${i * 0.08}s` } as React.CSSProperties}>
            <span className="font-mono-num text-4xl font-bold text-white/[0.06] absolute top-3 right-4">{String(i + 1).padStart(2, '0')}</span>
            <div className="mb-4 flex h-11 w-11 elementos-center justify-center rounded-[var(--radius-af-sm)] bg-[var(--color-dorado)]/12 text-[var(--color-dorado)]">
              <p.icono size={20} />
            </div>
            <h3 className="font-display text-base font-semibold text-white mb-1.5">{p.titulo}</h3>
            <p className="text-sm text-white/50 leading-relaxed">{p.desc}</p>
          </Tarjeta>
        ))}
      </div>
    </section>
  );
}
