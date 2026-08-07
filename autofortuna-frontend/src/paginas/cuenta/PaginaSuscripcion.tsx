import { Check, Star } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { Boton } from '../../componentes/ui/Boton';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import clsx from 'clsx';

const planes = [
  {
    id: 'gratuito',
    nombre: 'Plan Gratuito',
    precio: '$0',
    beneficios: ['Participación estándar en sorteos', 'Boletos electrónicos por correo', 'Soporte por correo electrónico'],
  },
  {
    id: 'premium',
    nombre: 'Plan Premium',
    precio: '$9.99/mes',
    destacado: true,
    beneficios: [
      'Descuentos exclusivos en paquetes',
      'Acceso anticipado a nuevos sorteos',
      'Soporte prioritario 24/7',
      'Notificaciones en tiempo real del sorteo',
      'Boletos de regalo mensuales',
    ],
  },
];

export function PaginaSuscripcion() {
  const { mostrarNotificacion } = useNotificaciones();

  return (
    <div>
      <EncabezadoPagina titulo="Suscripción" descripcion="Elige el plan que se ajuste a ti" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl">
        {planes.map((p) => (
          <Tarjeta key={p.id} interactiva className={clsx('relative flex flex-col', p.destacado && 'border-[var(--color-dorado)]/50 ring-1 ring-[var(--color-dorado)]/25')}>
            {p.destacado && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-dorado)] px-3 py-1 text-[11px] font-semibold text-[var(--color-negro)] flex elementos-center gap-1">
                <Star size={11} /> Recomendado
              </span>
            )}
            <h3 className="font-display text-lg font-semibold text-white text-center mt-2">{p.nombre}</h3>
            <div className="font-display font-mono-num text-3xl font-bold text-center text-[var(--color-dorado)] my-4">{p.precio}</div>
            <ul className="flex flex-col gap-2.5 mb-6 flex-1">
              {p.beneficios.map((b) => (
                <li key={b} className="flex elementos-start gap-2 text-sm text-white/60">
                  <Check size={15} className="text-[#5fbf65] shrink-0 mt-0.5" /> {b}
                </li>
              ))}
            </ul>
            <Boton
              anchoCompleto
              variante={p.destacado ? 'primary' : 'secondary'}
              onClick={() => mostrarNotificacion('success', `Plan ${p.nombre} activado`)}
            >
              {p.id === 'gratuito' ? 'Plan actual' : 'Mejorar a Premium'}
            </Boton>
          </Tarjeta>
        ))}
      </div>
    </div>
  );
}
