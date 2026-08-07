import { Ticket, Receipt, Star, TrendingUp } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { TarjetaEstadistica } from '../../componentes/comunes/TarjetaEstadistica';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { Insignia } from '../../componentes/ui/Insignia';
import { Boton } from '../../componentes/ui/Boton';
import { usuariosSimulados, boletosSimulados, facturasSimuladas } from '../../datos/datosSimulados';
import { formatearFecha } from '../../utilidades/formato';
import { Link } from 'react-router-dom';
import { RUTAS } from '../../constantes/rutas';

const usuario = usuariosSimulados[0];

const estadoTone = { activo: 'verde', ganador: 'dorado', perdedor: 'gris', anulado: 'rojo' } as const;

export function PaginaPanelCuenta() {
  const ultimosBoletos = boletosSimulados.slice(0, 4);

  return (
    <div>
      <EncabezadoPagina
        titulo={`Hola, ${usuario.nombre} 👋`}
        descripcion="Este es el resumen de tu actividad en AutoFortuna"
        accion={<Boton onClick={() => (window.location.href = RUTAS.comprar)}>Comprar más boletos</Boton>}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <TarjetaEstadistica label="Boletos activos" value={String(boletosSimulados.filter((b) => b.estado === 'activo').length)} icono={Ticket} />
        <TarjetaEstadistica label="Total invertido" value="$185.00" icono={TrendingUp} tendencia="12% este mes" tendenciaPositiva />
        <TarjetaEstadistica label="Facturas" value={String(facturasSimuladas.length)} icono={Receipt} />
        <TarjetaEstadistica label="Plan actual" value={usuario.plan === 'premium' ? 'Premium' : 'Gratuito'} icono={Star} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Tarjeta className="lg:col-span-2">
          <div className="mb-4 flex elementos-center justify-between">
            <h3 className="font-display font-semibold text-white">Últimos boletos</h3>
            <Link to={RUTAS.cuentaBoletos} className="text-sm text-[var(--color-dorado)] hover:underline">Ver todos</Link>
          </div>
          <div className="flex flex-col gap-3">
            {ultimosBoletos.map((b) => (
              <div key={b.id} className="flex elementos-center justify-between rounded-[var(--radius-af-sm)] border border-white/[0.06] px-4 py-3">
                <div>
                  <div className="font-mono-num text-sm font-semibold text-white">{b.numero}</div>
                  <div className="text-xs text-white/40">{formatearFecha(b.fecha)}</div>
                </div>
                <Insignia tono={estadoTone[b.estado]}>{b.estado}</Insignia>
              </div>
            ))}
          </div>
        </Tarjeta>

        <Tarjeta>
          <h3 className="font-display font-semibold text-white mb-4">Tu perfil</h3>
          <div className="flex flex-col gap-3 text-sm">
            <div><span className="text-white/40">Nombre: </span><span className="text-white">{usuario.nombre} {usuario.apellido}</span></div>
            <div><span className="text-white/40">Correo: </span><span className="text-white">{usuario.correo}</span></div>
            <div><span className="text-white/40">Ciudad: </span><span className="text-white">{usuario.ciudad}, {usuario.provincia}</span></div>
          </div>
          <Link to={RUTAS.cuentaConfiguracion}>
            <Boton variante="secondary" anchoCompleto className="mt-5">Editar perfil</Boton>
          </Link>
        </Tarjeta>
      </div>
    </div>
  );
}
