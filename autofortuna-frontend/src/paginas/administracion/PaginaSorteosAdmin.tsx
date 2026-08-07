import { useState } from 'react';
import { Plus, Pencil, Trash2, Play, Lock as LockIcon, History } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { BarraFiltros } from '../../componentes/comunes/BarraFiltros';
import { Tabla, type Columna } from '../../componentes/ui/Tabla';
import { Insignia } from '../../componentes/ui/Insignia';
import { Boton } from '../../componentes/ui/Boton';
import { VentanaModal } from '../../componentes/ui/VentanaModal';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { BarraProgreso } from '../../componentes/ui/BarraProgreso';
import { sorteoActivo } from '../../datos/datosSimulados';
import { formatearFecha, formatearNumero } from '../../utilidades/formato';
import type { Sorteo } from '../../tipos';
import { useNotificaciones } from '../../componentes/ui/Notificacion';

const historial: Sorteo[] = [
  sorteoActivo,
  { ...sorteoActivo, id: 'sor-2025-12', nombre: 'Sorteo Nacional Edición Diciembre 2025', estado: 'finalizado', boletosVendidos: 10000, fechaSorteo: '2025-12-20T20:00:00' },
  { ...sorteoActivo, id: 'sor-2025-09', nombre: 'Sorteo Nacional Edición Septiembre 2025', estado: 'finalizado', boletosVendidos: 10000, fechaSorteo: '2025-09-10T20:00:00' },
];

const estadoTone = { borrador: 'gris', publicado: 'azul', activo: 'verde', cerrado: 'rojo', finalizado: 'dorado' } as const;

export function PaginaSorteosAdmin() {
  const [busqueda, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const { mostrarNotificacion } = useNotificaciones();

  const filtrados = historial.filter((s) => s.nombre.toLowerCase().includes(busqueda.toLowerCase()));

  const columnas: Columna<Sorteo>[] = [
    { header: 'Sorteo', renderizador: (s) => <div className="font-medium text-white max-w-[220px] truncate">{s.nombre}</div> },
    { header: 'Vehículo', renderizador: (s) => `${s.vehiculo.marca} ${s.vehiculo.modelo}` },
    { header: 'Progreso', renderizador: (s) => <div className="w-32"><BarraProgreso value={s.boletosVendidos} max={s.boletosTotales} /></div> },
    { header: 'Fecha sorteo', renderizador: (s) => formatearFecha(s.fechaSorteo) },
    { header: 'Estado', renderizador: (s) => <Insignia tono={estadoTone[s.estado]}>{s.estado}</Insignia> },
    {
      header: '',
      renderizador: (s) => (
        <div className="flex elementos-center gap-1.5">
          <button onClick={() => mostrarNotificacion('info', `Editando ${s.nombre}`)} className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"><Pencil size={14} /></button>
          {s.estado !== 'finalizado' && (
            <button onClick={() => mostrarNotificacion('success', 'Sorteo publicado')} className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"><Play size={14} /></button>
          )}
          <button onClick={() => mostrarNotificacion('info', 'Sorteo cerrado')} className="rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"><LockIcon size={14} /></button>
          <button onClick={() => mostrarNotificacion('success', 'Sorteo eliminado')} className="rounded-full p-2 text-white/50 hover:bg-[var(--color-rojo)]/15 hover:text-[var(--color-rojo)]"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Sorteos" descripcion="Gestiona los sorteos nacionales" accion={<Boton icono={<Plus size={15} />} onClick={() => setModalOpen(true)}>Crear sorteo</Boton>} />
      <BarraFiltros busqueda={busqueda} alCambiarBusqueda={setSearch} />
      <Tabla columnas={columnas} data={filtrados} extractorClave={(s) => s.id} />

      <div className="mt-6 flex elementos-center gap-2 text-sm text-white/40">
        <History size={15} /> Mostrando historial completo de {formatearNumero(historial.length)} sorteos
      </div>

      <VentanaModal abierto={modalOpen} alCerrar={() => setModalOpen(false)} titulo="Crear sorteo">
        <form onSubmit={(e) => { e.preventDefault(); setModalOpen(false); mostrarNotificacion('success', 'Sorteo creado como borrador'); }} className="flex flex-col gap-4">
          <CampoTexto label="Nombre del sorteo" required placeholder="Sorteo Nacional Edición..." />
          <div className="grid grid-cols-2 gap-3">
            <CampoTexto label="Boletos totales" type="number" required defaultValue={10000} />
            <CampoTexto label="Precio por boleto" type="number" required defaultValue={5} />
          </div>
          <CampoTexto label="Fecha del sorteo" type="datetime-local" required />
          <Boton type="submit" anchoCompleto>Guardar como borrador</Boton>
        </form>
      </VentanaModal>
    </div>
  );
}
