import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Landmark, ShieldCheck, Ticket, CheckCircle2 } from 'lucide-react';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { Boton } from '../../componentes/ui/Boton';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Migas } from '../../componentes/ui/Migas';
import { useNotificaciones } from '../../componentes/ui/Notificacion';
import { formatearMoneda, calcularIva } from '../../utilidades/formato';
import { sorteoActivo } from '../../datos/datosSimulados';
import { RUTAS } from '../../constantes/rutas';
import {
  filtrarSoloLetras, formatearNumeroTarjeta, esNombreValido,
  esNumeroTarjetaValido, esVencimientoValido, esCvvValido,
} from '../../utilidades/validaciones';
import clsx from 'clsx';

type Metodo = 'tarjeta_credito' | 'tarjeta_debito' | 'deuna';

export function PaginaCheckout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { mostrarNotificacion } = useNotificaciones();

  const state = (location.state as { precio: number; boletos: number } | null) ?? { precio: 50, boletos: 10 };
  const [metodo, setMetodo] = useState<Metodo>('tarjeta_credito');
  const [cargando, setCargando] = useState(false);
  const [completado, setCompletado] = useState(false);

  const [numeroTarjeta, setNumeroTarjeta] = useState('');
  const [vencimiento, setVencimiento] = useState('');
  const [cvv, setCvv] = useState('');
  const [nombreTarjeta, setNombreTarjeta] = useState('');
  const [errores, setErrores] = useState<Record<string, string>>({});

  const subtotal = state.precio;
  const iva = calcularIva(subtotal);
  const total = subtotal + iva;

  function finalizarCompra(e: React.FormEvent) {
    e.preventDefault();

    if (metodo === 'deuna') {
      procesarPago();
      return;
    }

    const nuevosErrores: Record<string, string> = {};
    if (!esNumeroTarjetaValido(numeroTarjeta)) nuevosErrores.numeroTarjeta = 'Ingresa un número de tarjeta válido (13 a 16 dígitos)';
    if (!esVencimientoValido(vencimiento)) nuevosErrores.vencimiento = 'Formato inválido, usa MM/AA';
    if (!esCvvValido(cvv)) nuevosErrores.cvv = 'El CVV debe tener 3 o 4 dígitos';
    if (!esNombreValido(nombreTarjeta)) nuevosErrores.nombreTarjeta = 'Solo se permiten letras';

    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    procesarPago();
  }

  function procesarPago() {
    setCargando(true);
    setTimeout(() => {
      setCargando(false);
      setCompletado(true);
      mostrarNotificacion('success', '¡Compra realizada con éxito!');
    }, 1200);
  }

  if (completado) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-24 text-center">
        <div className="rounded-full bg-[var(--color-verde)]/15 p-4">
          <CheckCircle2 size={34} className="text-[#5fbf65]" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-white">¡Compra confirmada!</h1>
        <p className="mt-2 text-white/55">
          Tus {state.boletos} boletos fueron generados y enviados a tu correo electrónico. Ya estás participando en {sorteoActivo.nombre}.
        </p>
        <div className="mt-8 flex gap-3">
          <Boton variante="secondary" onClick={() => navigate(RUTAS.home)}>Volver al inicio</Boton>
          <Boton onClick={() => navigate(RUTAS.cuentaBoletos)}>Ver mis boletos</Boton>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
      <Migas elementos={[{ label: 'Inicio', to: RUTAS.home }, { label: 'Checkout' }]} />
      <h1 className="mt-4 mb-8 font-display text-2xl font-bold text-white">Finalizar compra</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <form onSubmit={finalizarCompra} className="lg:col-span-3 flex flex-col gap-6">
          <Tarjeta>
            <h3 className="font-display font-semibold text-white mb-4">Método de pago</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: 'tarjeta_credito' as const, label: 'Tarjeta Crédito', icono: CreditCard },
                { id: 'tarjeta_debito' as const, label: 'Tarjeta Débito', icono: CreditCard },
                { id: 'deuna' as const, label: 'deUna Pichincha', icono: Landmark },
              ].map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => setMetodo(m.id)}
                  className={clsx(
                    'flex flex-col items-center gap-2 rounded-[var(--radius-af-sm)] border px-4 py-4 text-sm transition-colors',
                    metodo === m.id ? 'border-[var(--color-dorado)] bg-[var(--color-dorado)]/8 text-[var(--color-dorado)]' : 'border-white/10 text-white/60 hover:border-white/25'
                  )}
                >
                  <m.icono size={20} />
                  {m.label}
                </button>
              ))}
            </div>

            {metodo !== 'deuna' ? (
              <div className="mt-5 flex flex-col gap-4">
                <CampoTexto
                  label="Número de tarjeta"
                  placeholder="4242 4242 4242 4242"
                  required
                  maxLength={19}
                  inputMode="numeric"
                  value={numeroTarjeta}
                  onChange={(e) => setNumeroTarjeta(formatearNumeroTarjeta(e.target.value))}
                  error={errores.numeroTarjeta}
                />
                <div className="grid grid-cols-2 gap-4">
                  <CampoTexto
                    label="Vencimiento"
                    placeholder="MM/AA"
                    required
                    maxLength={5}
                    value={vencimiento}
                    onChange={(e) => {
                      let v = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
                      if (v.length >= 3) v = `${v.slice(0, 2)}/${v.slice(2)}`;
                      setVencimiento(v);
                    }}
                    error={errores.vencimiento}
                  />
                  <CampoTexto
                    label="CVV"
                    placeholder="123"
                    required
                    maxLength={4}
                    inputMode="numeric"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, ''))}
                    error={errores.cvv}
                  />
                </div>
                <CampoTexto
                  label="Nombre en la tarjeta"
                  placeholder="Como aparece en la tarjeta"
                  required
                  value={nombreTarjeta}
                  onChange={(e) => setNombreTarjeta(filtrarSoloLetras(e.target.value))}
                  error={errores.nombreTarjeta}
                />
              </div>
            ) : (
              <div className="mt-5 rounded-[var(--radius-af-sm)] border border-white/10 bg-[var(--color-negro-soft)] p-4 text-sm text-white/60">
                Serás redirigido a la app de deUna Banco Pichincha para confirmar tu pago de forma segura.
              </div>
            )}
          </Tarjeta>

          <div className="flex items-center gap-2 text-xs text-white/40">
            <ShieldCheck size={14} className="text-[var(--color-dorado)]" />
            Esta es una interfaz de demostración — no se procesan pagos reales.
          </div>

          <Boton type="submit" size="lg" cargando={cargando} anchoCompleto>
            Finalizar compra · {formatearMoneda(total)}
          </Boton>
        </form>

        <div className="lg:col-span-2">
          <Tarjeta className="sticky top-24">
            <h3 className="font-display font-semibold text-white mb-4">Resumen de compra</h3>
            <div className="flex items-center gap-3 rounded-[var(--radius-af-sm)] bg-[var(--color-negro-soft)] p-3.5 mb-4">
              <div className="rounded-full bg-[var(--color-dorado)]/12 p-2 text-[var(--color-dorado)]"><Ticket size={16} /></div>
              <div>
                <div className="text-sm font-medium text-white">{state.boletos} boletos</div>
                <div className="text-xs text-white/40">{sorteoActivo.nombre}</div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 text-sm border-t border-white/10 pt-4">
              <div className="flex justify-between text-white/60"><span>Subtotal</span><span className="font-mono-num">{formatearMoneda(subtotal)}</span></div>
              <div className="flex justify-between text-white/60"><span>IVA (15%)</span><span className="font-mono-num">{formatearMoneda(iva)}</span></div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 text-base font-semibold text-white">
                <span>Total</span><span className="font-mono-num text-[var(--color-dorado)]">{formatearMoneda(total)}</span>
              </div>
            </div>
          </Tarjeta>
        </div>
      </div>
    </div>
  );
}