import { Download } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { Boton } from '../../componentes/ui/Boton';
import { Selector } from '../../componentes/ui/Selector';
import { reporteMensualSimulado, provinciasEcuador } from '../../datos/datosSimulados';
import { formatearMoneda } from '../../utilidades/formato';
import { generarExcelReporte } from '../../utilidades/generarExcel';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { useNotificaciones } from '../../componentes/ui/Notificacion';

const distribucionPago = [
  { name: 'Tarjeta Crédito', value: 48 },
  { name: 'Tarjeta Débito', value: 31 },
  { name: 'deUna', value: 21 },
];
const COLORS = ['#D4AF37', '#1565C0', '#2E7D32'];

export function PaginaReportesAdmin() {
  const { mostrarNotificacion } = useNotificaciones();
  const totalVentas = reporteMensualSimulado.reduce((sum, r) => sum + r.ventas, 0);

  function exportar() {
    generarExcelReporte(reporteMensualSimulado);
    mostrarNotificacion('success', 'Reporte exportado como Excel');
  }

  return (
    <div>
      <EncabezadoPagina
        titulo="Reportes"
        descripcion={`Ventas totales del periodo: ${formatearMoneda(totalVentas)}`}
        accion={<Boton icono={<Download size={15} />} onClick={exportar}>Exportar Excel</Boton>}
      />

      <div className="mb-5 flex flex-wrap gap-3">
        <div className="w-48"><Selector placeholder="Provincia" opciones={provinciasEcuador.map((p) => ({ value: p, label: p }))} /></div>
        <div className="w-48"><Selector placeholder="Sorteo" opciones={[{ value: 'sor-2026-01', label: 'Edición Enero 2026' }]} /></div>
        <div className="w-48"><Selector placeholder="Método de pago" opciones={[
          { value: 'tarjeta_credito', label: 'Tarjeta Crédito' },
          { value: 'tarjeta_debito', label: 'Tarjeta Débito' },
          { value: 'deuna', label: 'deUna' },
        ]} /></div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Tarjeta className="lg:col-span-2">
          <h3 className="font-display font-semibold text-white mb-5">Evolución de ventas</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={reporteMensualSimulado}>
              <defs>
                <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="mes" stroke="rgba(255,255,255,0.35)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.35)" fontSize={12} />
              <Tooltip contentStyle={{ background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }} />
              <Area type="monotone" dataKey="ventas" stroke="#D4AF37" strokeWidth={2.5} fill="url(#colorVentas)" />
            </AreaChart>
          </ResponsiveContainer>
        </Tarjeta>

        <Tarjeta>
          <h3 className="font-display font-semibold text-white mb-5">Métodos de pago</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={distribucionPago} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                {distribucionPago.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {distribucionPago.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-xs text-white/60">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i] }} /> {d.name} — {d.value}%
              </div>
            ))}
          </div>
        </Tarjeta>
      </div>
    </div>
  );
}