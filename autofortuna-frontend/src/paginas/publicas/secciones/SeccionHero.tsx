import { Gauge, Ticket } from 'lucide-react';
import { Boton } from '../../../componentes/ui/Boton';
import { BarraProgreso } from '../../../componentes/ui/BarraProgreso';
import { useCuentaRegresiva } from '../../../ganchos/useCuentaRegresiva';
import { sorteoActivo } from '../../../datos/datosSimulados';
import { formatearNumero } from '../../../utilidades/formato';

export function SeccionHero() {
  const countdown = useCuentaRegresiva(sorteoActivo.fechaSorteo);
  const restantes = sorteoActivo.boletosTotales - sorteoActivo.boletosVendidos;

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-[var(--color-dorado)]/10 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 elementos-center gap-12 px-5 py-14 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="animate-fade-up">
          <span className="inline-flex elementos-center gap-2 rounded-full border border-[var(--color-dorado)]/30 bg-[var(--color-dorado)]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--color-dorado)]">
            <Gauge size={13} /> SORTEO NACIONAL EN VIVO
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
            Gana un {sorteoActivo.vehiculo.marca} {sorteoActivo.vehiculo.modelo} {sorteoActivo.vehiculo.anio}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/60">
            Participa desde ${sorteoActivo.precioBoleto} y sé parte del sorteo más transparente del país.
            Boletos electrónicos, entrega inmediata y verificación notarial en cada edición.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Boton size="lg" icono={<Ticket size={17} />} onClick={() => document.getElementById('comprar')?.scrollIntoView({ behavior: 'smooth' })}>
              Comprar boletos
            </Boton>
            <Boton size="lg" variante="outline" onClick={() => document.getElementById('premio')?.scrollIntoView({ behavior: 'smooth' })}>
              Ver el premio
            </Boton>
          </div>

          <div className="mt-10 grid grid-cols-4 gap-3 max-w-md">
            {[
              { value: countdown.dias, label: 'Días' },
              { value: countdown.horas, label: 'Horas' },
              { value: countdown.minutos, label: 'Min' },
              { value: countdown.segundos, label: 'Seg' },
            ].map((c) => (
              <div key={c.label} className="rounded-[var(--radius-af-sm)] border border-white/10 bg-[var(--color-negro-card)] py-3 text-center">
                <div className="font-mono-num text-2xl font-bold text-[var(--color-dorado)]">{String(c.value).padStart(2, '0')}</div>
                <div className="text-[10px] uppercase tracking-wide text-white/40">{c.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <div className="ticket-shape overflow-hidden border border-white/10 bg-[var(--color-negro-card)] shadow-2xl">
            <img
              src={sorteoActivo.vehiculo.imagenes[0]}
              alt={`${sorteoActivo.vehiculo.marca} ${sorteoActivo.vehiculo.modelo}`}
              className="h-72 w-full object-cover sm:h-96"
            />
            <div className="ticket-notch left" />
            <div className="ticket-notch right" />
            <div className="border-t-2 border-dashed border-white/10 p-6">
              <div className="flex elementos-center justify-between mb-3">
                <div>
                  <div className="text-xs text-white/40">Valor comercial</div>
                  <div className="font-display text-xl font-bold text-white">
                    {new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(sorteoActivo.vehiculo.valorComercial)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-white/40">Boletos restantes</div>
                  <div className="font-mono-num text-xl font-bold text-[var(--color-dorado)]">{formatearNumero(restantes)}</div>
                </div>
              </div>
              <BarraProgreso value={sorteoActivo.boletosVendidos} max={sorteoActivo.boletosTotales} label={`${formatearNumero(sorteoActivo.boletosVendidos)} de ${formatearNumero(sorteoActivo.boletosTotales)} boletos vendidos`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
