import { useState } from 'react';
import { FileDown, FileCode2 } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { BarraFiltros } from '../../componentes/comunes/BarraFiltros';
import { Tabla, type Columna } from '../../componentes/ui/Tabla';
import { Insignia } from '../../componentes/ui/Insignia';
import { facturasSimuladas, usuariosSimulados } from '../../datos/datosSimulados';
import { formatearFecha } from '../../utilidades/formato';
import { generarPdfFactura, generarXmlFactura } from '../../utilidades/generarPdf';
import type { Factura } from '../../tipos';
import { useNotificaciones } from '../../componentes/ui/Notificacion';

const estadoTone = { pagada: 'verde', pendiente: 'azul', anulada: 'rojo' } as const;

function usuarioNombre(id: string) {
  const u = usuariosSimulados.find((x) => x.id === id);
  return u ? `${u.nombre} ${u.apellido}` : id;
}

function buscarUsuario(id: string) {
  return usuariosSimulados.find((x) => x.id === id);
}

export function PaginaFacturasAdmin() {
  const [busqueda, setSearch] = useState('');
  const { mostrarNotificacion } = useNotificaciones();

  const filtradas = facturasSimuladas.filter((f) => f.numero.toLowerCase().includes(busqueda.toLowerCase()));

  const columnas: Columna<Factura>[] = [
    { header: 'Número', renderizador: (f) => <span className="font-mono-num font-medium">{f.numero}</span> },
    { header: 'Usuario', renderizador: (f) => usuarioNombre(f.usuarioId) },
    { header: 'Fecha', renderizador: (f) => formatearFecha(f.fecha) },
    { header: 'Estado', renderizador: (f) => <Insignia tono={estadoTone[f.estado]}>{f.estado}</Insignia> },
    {
      header: '',
      renderizador: (f) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => { generarPdfFactura(f, buscarUsuario(f.usuarioId)); mostrarNotificacion('success', `${f.numero}.pdf descargado`); }}
            className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"
          ><FileDown size={14} /></button>
          <button
            onClick={() => { generarXmlFactura(f, buscarUsuario(f.usuarioId)); mostrarNotificacion('success', `${f.numero}.xml descargado`); }}
            className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"
          ><FileCode2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Facturas" descripcion={`${filtradas.length} facturas emitidas`} />
      <BarraFiltros busqueda={busqueda} alCambiarBusqueda={setSearch} />
      <Tabla columnas={columnas} data={filtradas} extractorClave={(f) => f.id} />
    </div>
  );
}