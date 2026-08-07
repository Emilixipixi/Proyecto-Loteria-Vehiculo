import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { EncabezadoPagina } from '../../componentes/comunes/EncabezadoPagina';
import { Tarjeta } from '../../componentes/ui/Tarjeta';
import { Boton } from '../../componentes/ui/Boton';
import { VentanaModal } from '../../componentes/ui/VentanaModal';
import { CampoTexto } from '../../componentes/ui/CampoTexto';
import { Dialogo } from '../../componentes/ui/Dialogo';
import { vehiculoPrincipal, vehiculosGanadores } from '../../datos/vehiculosSimulados';
import { formatearMoneda } from '../../utilidades/formato';
import { useNotificaciones } from '../../componentes/ui/Notificacion';

export function PaginaPremiosAdmin() {
  const [modalOpen, setModalOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { mostrarNotificacion } = useNotificaciones();

  const premios = [
    { id: 'p1', nombre: `${vehiculoPrincipal.marca} ${vehiculoPrincipal.modelo}`, imagen: vehiculoPrincipal.imagenes[0], valor: vehiculoPrincipal.valorComercial, activo: true },
    ...vehiculosGanadores.map((v, i) => ({ id: `p${i + 2}`, nombre: v.vehiculo, imagen: v.imagenUrl, valor: 24000 + i * 2000, activo: false })),
  ];

  return (
    <div>
      <EncabezadoPagina titulo="Premios" descripcion="Vehículos disponibles como premio" accion={<Boton icono={<Plus size={15} />} onClick={() => setModalOpen(true)}>Agregar premio</Boton>} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {premios.map((p) => (
          <Tarjeta key={p.id} interactiva relleno="none" className="overflow-hidden">
            <img src={p.imagen} alt={p.nombre} className="h-44 w-full object-cover" />
            <div className="p-4">
              <div className="flex elementos-center justify-between">
                <h4 className="font-display font-semibold text-white">{p.nombre}</h4>
                {p.activo && <span className="rounded-full bg-[var(--color-verde)]/15 px-2 py-0.5 text-[10px] font-semibold text-[#5fbf65]">Activo</span>}
              </div>
              <div className="font-mono-num text-sm text-[var(--color-dorado)] mt-1">{formatearMoneda(p.valor)}</div>
              <div className="mt-3 flex gap-2">
                <Boton size="sm" variante="secondary" icono={<Pencil size={13} />} anchoCompleto onClick={() => mostrarNotificacion('info', `Editando ${p.nombre}`)}>Editar</Boton>
                <Boton size="sm" variante="peligro" icono={<Trash2 size={13} />} onClick={() => setDialogOpen(true)} />
              </div>
            </div>
          </Tarjeta>
        ))}
      </div>

      <VentanaModal abierto={modalOpen} alCerrar={() => setModalOpen(false)} titulo="Agregar premio">
        <form onSubmit={(e) => { e.preventDefault(); setModalOpen(false); mostrarNotificacion('success', 'Premio agregado'); }} className="flex flex-col gap-4">
          <CampoTexto label="Marca" required />
          <CampoTexto label="Modelo" required />
          <div className="grid grid-cols-2 gap-3">
            <CampoTexto label="Año" type="number" required />
            <CampoTexto label="Valor comercial" type="number" required />
          </div>
          <CampoTexto label="URL de imagen" placeholder="https://..." required />
          <Boton type="submit" anchoCompleto>Guardar premio</Boton>
        </form>
      </VentanaModal>

      <Dialogo
        abierto={dialogOpen}
        alCerrar={() => setDialogOpen(false)}
        alConfirmar={() => { setDialogOpen(false); mostrarNotificacion('success', 'Premio eliminado'); }}
        titulo="¿Eliminar premio?"
        descripcion="Esta acción no se puede deshacer."
        etiquetaConfirmar="Eliminar"
        peligro
      />
    </div>
  );
}
