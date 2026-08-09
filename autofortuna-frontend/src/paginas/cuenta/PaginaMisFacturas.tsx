import { useState } from 'react';
import { FileDown } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { BarraFiltros } from '../../componentes/comunes/BarraFiltros';
import { Tabla, type Columna } from '../../componentes/ui/Tabla';
import { Insignia } from '../../componentes/ui/Insignia';
import { Boton } from '../../componentes/ui/Boton';
import { facturasSimuladas, usuariosSimulados } from '../../datos/datosSimulados';
import { formatearMoneda, formatearFecha } from '../../utilidades/formato';
import { generarPdfFactura } from '../../utilidades/generarPdf';
import type { Factura } from '../../tipos';
import { useNotificaciones } from '../../componentes/ui/Notificacion';

const estadoTone = { pagada: 'verde', pendiente: 'azul', anulada: 'rojo' } as const;

export function PaginaMisFacturas() {
  const [busqueda, setSearch] = useState('');
  const { mostrarNotificacion } = useNotificaciones();

  const filtradas = facturasSimuladas.filter((f) => f.numero.toLowerCase().includes(busqueda.toLowerCase()));

  function descargar(factura: Factura) {
    const usuario = usuariosSimulados.find((u) => u.id === factura.usuarioId);
    generarPdfFactura(factura, usuario);
    mostrarNotificacion('success', `${factura.numero}.pdf descargado`);
  }

  const columnas: Columna<Factura>[] = [
    { header: 'Número', renderizador: (f) => <span className="font-mono-num font-medium">{f.numero}</span> },
    { header: 'Fecha', renderizador: (f) => formatearFecha(f.fecha) },
    { header: 'Valor', renderizador: (f) => <span className="font-mono-num">{formatearMoneda(f.valor)}</span> },
    { header: 'Estado', renderizador: (f) => <Insignia tono={estadoTone[f.estado]}>{f.estado}</Insignia> },
    {
      header: '',
      renderizador: (f) => (
        <Boton size="sm" variante="ghost" icono={<FileDown size={14} />} onClick={() => descargar(f)}>
          PDF
        </Boton>
      ),
    },
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Mis facturas" descripcion="Historial de tus comprobantes de pago" />
      <BarraFiltros busqueda={busqueda} alCambiarBusqueda={setSearch} />
      <Tabla columnas={columnas} data={filtradas} extractorClave={(f) => f.id} etiquetaVacio="No se encontraron facturas" />
    </div>
  );
}