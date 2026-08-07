import { useState } from 'react';
import { Ticket, Gift, Sparkles, AlertCircle } from 'lucide-react';
import { Tarjeta } from '../../../componentes/ui/Tarjeta';
import { Boton } from '../../../componentes/ui/Boton';
import { paquetesBoletos } from '../../../datos/datosSimulados';
import { calcularBoletosPersonalizados } from '../../../utilidades/formato';
import { useNavigate } from 'react-router-dom';
import { RUTAS } from '../../../constantes/rutas';

export function SeccionCompra() {
  const navigate = useNavigate();
  const [monto, setMonto] = useState('');
  const montoNum = Number(monto);
  const resultado = monto ? calcularBoletosPersonalizados(montoNum) : null;

  function comprarPaquete(precio: number, boletos: number) {
    navigate(RUTAS.checkout, { state: { precio, boletos } });
  }

  return (
    <section id="comprar" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-dorado)]">Participa hoy</span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Elige tu paquete de boletos</h2>
        <p className="mt-3 text-white/50 max-w-xl mx-auto">Mientras más boletos, más oportunidades de ganar. Todos son transferibles al instante.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {paquetesBoletos.map((pkg) => (
          <Tarjeta
            key={pkg.id}
            interactiva
            className={`ticket-shape relative flex flex-col ${pkg.destacado ? 'border-[var(--color-dorado)]/50 ring-1 ring-[var(--color-dorado)]/30' : ''}`}
          >
            {pkg.etiqueta && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--color-dorado)] px-3 py-1 text-[11px] font-semibold text-[var(--color-negro)] flex elementos-center gap-1">
                <Sparkles size={11} /> {pkg.etiqueta}
              </span>
            )}
            <div className="ticket-notch left" />
            <div className="ticket-notch right" />
            <div className="text-center py-2">
              <div className="font-display font-mono-num text-3xl font-extrabold text-white">${pkg.precio}</div>
              <div className="mt-1.5 flex elementos-center justify-center gap-1.5 text-sm text-white/50">
                <Ticket size={14} className="text-[var(--color-dorado)]" />
                {pkg.boletos} boleto{pkg.boletos > 1 ? 's' : ''}
              </div>
              {pkg.boletosGratis > 0 && (
                <div className="mt-1 flex elementos-center justify-center gap-1 text-xs text-[#5fbf65]">
                  <Gift size={12} /> +{pkg.boletosGratis} gratis
                </div>
              )}
            </div>
            <div className="my-4 border-t-2 border-dashed border-white/10" />
            <Boton anchoCompleto onClick={() => comprarPaquete(pkg.precio, pkg.boletos + pkg.boletosGratis)}>
              Comprar
            </Boton>
          </Tarjeta>
        ))}

        {/* Monto personalizado */}
        <Tarjeta interactiva className="ticket-shape flex flex-col border-[var(--color-azul)]/30">
          <div className="ticket-notch left" />
          <div className="ticket-notch right" />
          <div className="text-center py-1">
            <div className="mb-2 inline-flex elementos-center gap-1.5 rounded-full bg-[var(--color-azul)]/12 px-3 py-1 text-[11px] font-semibold text-[#5b9ce6]">
              Monto personalizado
            </div>
            <input
              type="number"
              min={5}
              step={5}
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              placeholder="$0"
              className="w-full bg-transparent text-center font-display font-mono-num text-3xl font-extrabold text-white outline-none placeholder:text-white/20"
            />
            {resultado?.valido ? (
              <div className="mt-1.5 text-sm text-white/50">
                {resultado.boletos} boletos
                {resultado.gratis > 0 && <span className="text-[#5fbf65]"> · +{resultado.gratis} gratis</span>}
              </div>
            ) : monto ? (
              <div className="mt-1.5 flex elementos-center justify-center gap-1 text-xs text-[var(--color-rojo)]">
                <AlertCircle size={12} /> Ingresa un múltiplo de $5
              </div>
            ) : (
              <div className="mt-1.5 text-sm text-white/30">Múltiplos de $5</div>
            )}
          </div>
          <div className="my-4 border-t-2 border-dashed border-white/10" />
          <Boton
            anchoCompleto
            variante="secondary"
            disabled={!resultado?.valido}
            onClick={() => resultado?.valido && comprarPaquete(montoNum, resultado.boletos + resultado.gratis)}
          >
            Comprar
          </Boton>
        </Tarjeta>
      </div>
    </section>
  );
}
