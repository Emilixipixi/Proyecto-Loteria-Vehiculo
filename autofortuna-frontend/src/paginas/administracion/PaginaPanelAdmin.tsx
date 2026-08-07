import { DollarSign, Ticket, Users, Trophy, TrendingUp, PackageCheck } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { TarjetaEstadistica } from '../../componentes/comunes/TarjetaEstadistica';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { reporteMensualSimulado, sorteoActivo, usuariosSimulados } from '../../datos/datosSimulados';
import { formatearMoneda, formatearNumero } from '../../utilidades/formato';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';

export function PaginaPanelAdmin() {
  const restantes = sorteoActivo.boletosTotales - sorteoActivo.boletosVendidos;

  return (
    <div>
      <EncabezadoPagina titulo="Dashboard" descripcion="Resumen general de la plataforma" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <TarjetaEstadistica label="Ventas del día" value={formatearMoneda(845)} icono={DollarSign} tendencia="8% vs ayer" tendenciaPositiva />
        <TarjetaEstadistica label="Ventas del mes" value={formatearMoneda(8450)} icono={TrendingUp} tendencia="14% vs mes anterior" tendenciaPositiva />
        <TarjetaEstadistica label="Ganancias netas" value={formatearMoneda(6120)} icono={PackageCheck} />
        <TarjetaEstadistica label="Usuarios registrados" value={formatearNumero(usuariosSimulados.length * 812)} icono={Users} tendencia="5.2% este mes" tendenciaPositiva />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <TarjetaEstadistica label="Boletos vendidos" value={formatearNumero(sorteoActivo.boletosVendidos)} icono={Ticket} />
        <TarjetaEstadistica label="Boletos disponibles" value={formatearNumero(restantes)} icono={Ticket} />
        <TarjetaEstadistica label="Sorteos activos" value="1" icono={Trophy} />
        <TarjetaEstadistica label="Premios entregados" value="3" icono={PackageCheck} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Tarjeta>
          <h3 className="font-display font-semibold text-white mb-5">Ventas mensuales</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={reporteMensualSimulado}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="mes" stroke="rgba(255,255,255,0.35)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.35)" fontSize={12} />
              <Tooltip contentStyle={{ background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }} />
              <Line type="monotone" dataKey="ventas" stroke="#D4AF37" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Tarjeta>

        <Tarjeta>
          <h3 className="font-display font-semibold text-white mb-5">Boletos vendidos por mes</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={reporteMensualSimulado}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="mes" stroke="rgba(255,255,255,0.35)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.35)" fontSize={12} />
              <Tooltip contentStyle={{ background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="boletos" fill="#D4AF37" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Tarjeta>
      </div>
    </div>
  );
}
