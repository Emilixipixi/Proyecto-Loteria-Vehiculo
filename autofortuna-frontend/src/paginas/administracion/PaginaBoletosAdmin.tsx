import { useState } from 'react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { BarraFiltros } from '../../componentes/comunes/BarraFiltros';
import { Tabla, type Columna } from '../../componentes/ui/Tabla';
import { Insignia } from '../../componentes/ui/Insignia';
import { Paginacion } from '../../componentes/ui/Paginacion';
import { boletosSimulados, usuariosSimulados } from '../../datos/datosSimulados';
import { formatearFecha } from '../../utilidades/formato';
import type { Boleto } from '../../tipos';

const estadoTone = { activo: 'verde', ganador: 'dorado', perdedor: 'gris', anulado: 'rojo' } as const;
const PAGE_SIZE = 8;

function usuarioNombre(id: string) {
  const u = usuariosSimulados.find((x) => x.id === id);
  return u ? `${u.nombre} ${u.apellido}` : id;
}

export function PaginaBoletosAdmin() {
  const [busqueda, setSearch] = useState('');
  const [estado, setEstado] = useState('');
  const [page, setPage] = useState(1);

  const filtrados = boletosSimulados.filter(
    (b) => b.numero.toLowerCase().includes(busqueda.toLowerCase()) && (estado ? b.estado === estado : true)
  );
  const paginados = filtrados.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columnas: Columna<Boleto>[] = [
    { header: 'Número', renderizador: (b) => <span className="font-mono-num font-medium">{b.numero}</span> },
    { header: 'Usuario', renderizador: (b) => usuarioNombre(b.usuarioId) },
    { header: 'Fecha', renderizador: (b) => formatearFecha(b.fecha) },
    { header: 'Estado', renderizador: (b) => <Insignia tono={estadoTone[b.estado]}>{b.estado}</Insignia> },
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Boletos" descripcion={`${filtrados.length} boletos encontrados`} />
      <BarraFiltros
        busqueda={busqueda}
        alCambiarBusqueda={(v) => { setSearch(v); setPage(1); }}
        filtros={[{ label: 'Estado', value: estado, onChange: (v) => { setEstado(v); setPage(1); }, opciones: [
          { value: 'activo', label: 'Activo' },
          { value: 'ganador', label: 'Ganador' },
          { value: 'perdedor', label: 'Perdedor' },
          { value: 'anulado', label: 'Anulado' },
        ]}]}
      />
      <Tabla columnas={columnas} data={paginados} extractorClave={(b) => b.id} />
      <div className="mt-5">
        <Paginacion page={page} totalPages={Math.max(1, Math.ceil(filtrados.length / PAGE_SIZE))} onChange={setPage} />
      </div>
    </div>
  );
}
