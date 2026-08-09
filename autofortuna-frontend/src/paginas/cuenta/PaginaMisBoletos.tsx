import { useState } from 'react';
import { Download } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { BarraFiltros } from '../../componentes/comunes/BarraFiltros';
import { Tabla, type Columna } from '../../componentes/ui/Tabla';
import { Insignia } from '../../componentes/ui/Insignia';
import { Boton } from '../../componentes/ui/Boton';
import { Paginacion } from '../../componentes/ui/Paginacion';
import { boletosSimulados } from '../../datos/datosSimulados';
import { formatearFecha } from '../../utilidades/formato';
import { generarPdfBoleto } from '../../utilidades/generarPdf';
import type { Boleto } from '../../tipos';
import { useNotificaciones } from '../../componentes/ui/Notificacion';

const estadoTone = { activo: 'verde', ganador: 'dorado', perdedor: 'gris', anulado: 'rojo' } as const;
const PAGE_SIZE = 6;

export function PaginaMisBoletos() {
  const [busqueda, setSearch] = useState('');
  const [estado, setEstado] = useState('');
  const [page, setPage] = useState(1);
  const { mostrarNotificacion } = useNotificaciones();

  const filtrados = boletosSimulados.filter(
    (b) => b.numero.toLowerCase().includes(busqueda.toLowerCase()) && (estado ? b.estado === estado : true)
  );
  const paginados = filtrados.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function descargar(b: Boleto) {
    generarPdfBoleto(b.numero, b.sorteoNombre, b.fecha, b.estado);
    mostrarNotificacion('success', `Boleto ${b.numero}.pdf descargado`);
  }

  const columnas: Columna<Boleto>[] = [
    { header: 'Número', renderizador: (b) => <span className="font-mono-num font-medium">{b.numero}</span> },
    { header: 'Sorteo', renderizador: (b) => b.sorteoNombre, className: 'max-w-[220px] truncate' },
    { header: 'Fecha', renderizador: (b) => formatearFecha(b.fecha) },
    { header: 'Estado', renderizador: (b) => <Insignia tono={estadoTone[b.estado]}>{b.estado}</Insignia> },
    {
      header: '',
      renderizador: (b) => (
        <Boton size="sm" variante="ghost" icono={<Download size={14} />} onClick={() => descargar(b)}>
          Descargar
        </Boton>
      ),
    },
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Mis boletos" descripcion="Todos los boletos electrónicos asociados a tu cuenta" />
      <BarraFiltros
        busqueda={busqueda}
        alCambiarBusqueda={(v) => { setSearch(v); setPage(1); }}
        filtros={[
          { label: 'Estado', value: estado, onChange: (v) => { setEstado(v); setPage(1); }, opciones: [
            { value: 'activo', label: 'Activo' },
            { value: 'ganador', label: 'Ganador' },
            { value: 'perdedor', label: 'Perdedor' },
            { value: 'anulado', label: 'Anulado' },
          ]},
        ]}
      />
      <Tabla columnas={columnas} data={paginados} extractorClave={(b) => b.id} etiquetaVacio="No se encontraron boletos" />
      <div className="mt-5">
        <Paginacion page={page} totalPages={Math.max(1, Math.ceil(filtrados.length / PAGE_SIZE))} onChange={setPage} />
      </div>
    </div>
  );
}